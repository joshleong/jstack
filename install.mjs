#!/usr/bin/env node
// Install jstack into a repository:
//   node install.mjs <repo> [--project NAME] [--check]
//   node install.mjs --list
//
// Writes <repo>/.claude/skills/jstack (and <repo>/.agents/skills/jstack where `.agents/skills`
// exists) from skill/, with each {{dial}} replaced by its value from dials.toml; the project's
// adapter, projects/<name>.md, as project.md; the project's own chapters, projects/<name>/…, as
// project/…; the licence and notice files at the root (LICENSE-*, NOTICE-*); and a VERSION file.
// --check writes nothing, exits 1 when an installed copy is not what this source would install,
// and names the first file that differs. --list prints the adapters. No dependencies; nothing is
// fetched.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const lf = (s) => s.replace(/\r/g, "");
const read = (p) => lf(readFileSync(p, "utf8"));
const byPath = (a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);

/** Folders never walked, in the source or in an installed copy. */
const SKIP = new Set(["node_modules", ".git"]);

/** Every file under `dir`, as forward-slash paths relative to it, sorted. */
export function walk(dir, under = "") {
  let out = [];
  for (const name of readdirSync(join(dir, under)).sort()) {
    if (SKIP.has(name)) continue;
    const rel = under ? `${under}/${name}` : name;
    if (statSync(join(dir, rel)).isDirectory()) out = out.concat(walk(dir, rel));
    else out.push(rel);
  }
  return out.sort();
}

/** The digest Control computes too (control_core::jstack::digest): path, a newline, the text with
 *  carriage returns removed, a newline and a zero byte, for each file in path order. */
export function digest(files) {
  const h = createHash("sha256");
  for (const [path, text] of [...files].sort(byPath)) {
    h.update(path, "utf8");
    h.update("\n");
    h.update(lf(text), "utf8");
    h.update("\n\0");
  }
  return h.digest("hex").slice(0, 12);
}

/** dials.toml: one table a dial, `value = <whole number>` in each. */
export function dials(text) {
  const out = {};
  let table = null;
  for (const raw of lf(text).split("\n")) {
    const line = raw.trim();
    const head = /^\[([a-z_]+)\]$/.exec(line);
    if (head) table = head[1];
    const value = /^value\s*=\s*(\d+)\s*$/.exec(line);
    if (value && table) out[table] = value[1];
  }
  return out;
}

/** Replace every {{dial}}. A name with no dial is an error, never left in the text. */
export function render(text, values, file) {
  return text.replace(/\{\{([a-z_]+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`${file}: no dial named ${key}`);
    return values[key];
  });
}

export function version(root = here) {
  const m = /^version\s*=\s*"([^"]+)"/m.exec(read(join(root, "jstack.toml")));
  if (!m) throw new Error("jstack.toml has no version");
  return m[1];
}

/** The adapters in projects/: name, the title line, and how many files its own folder holds. */
export function adapters(root = here) {
  const dir = join(root, "projects");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort()
    .map((f) => {
      const name = f.replace(/\.md$/, "");
      const text = read(join(dir, f));
      const title = (/^# This project: (.+)$/m.exec(text) || [, name])[1].trim();
      const own = join(dir, name);
      const files = existsSync(own) && statSync(own).isDirectory() ? walk(own) : [];
      return { name, title, files };
    });
}

/** The files this source installs for a project, and the stamp that records what they came from.
 *  `source` is what the digest of origin covers: dials.toml, the adapter, the project's own folder
 *  and skill/, each under its path in this repository. `files` is what is written, under its path in
 *  the installed folder. Licence files are installed but are not part of the source digest. */
export function build(project, root = here) {
  const adapter = join(root, "projects", `${project}.md`);
  if (!/^[a-z0-9-]+$/.test(project) || !existsSync(adapter)) {
    const known = adapters(root).map((a) => a.name);
    throw new Error(`no adapter projects/${project}.md. Known: ${known.join(", ")}. Copy projects/_template.md to add one.`);
  }
  const dialText = read(join(root, "dials.toml"));
  const values = dials(dialText);
  const adapterText = read(adapter);
  const source = [["dials.toml", dialText], [`projects/${project}.md`, adapterText]];
  const out = [["project.md", render(adapterText, values, `projects/${project}.md`)]];
  for (const name of readdirSync(root).sort()) {
    if (/^(LICENSE|NOTICE)-/.test(name) && statSync(join(root, name)).isFile()) out.push([name, read(join(root, name))]);
  }
  const own = join(root, "projects", project);
  if (existsSync(own) && statSync(own).isDirectory()) {
    for (const rel of walk(own)) {
      const text = read(join(own, rel));
      source.push([`projects/${project}/${rel}`, text]);
      out.push([`project/${rel}`, render(text, values, `projects/${project}/${rel}`)]);
    }
  }
  for (const rel of walk(join(root, "skill"))) {
    const text = read(join(root, "skill", rel));
    source.push([`skill/${rel}`, text]);
    out.push([rel, render(text, values, `skill/${rel}`)]);
  }
  out.sort(byPath);
  const stamp = `version = "${version(root)}"\nproject = "${project}"\nsource = "${digest(source)}"\ninstalled = "${digest(out)}"\n`;
  return { files: out, stamp };
}

/** Where a repository's copies go: .claude always, .agents where that skills folder exists. */
export function targets(repo) {
  const out = [join(repo, ".claude", "skills", "jstack")];
  if (existsSync(join(repo, ".agents", "skills"))) out.push(join(repo, ".agents", "skills", "jstack"));
  return out;
}

/** An installed copy, as [path, text], without its VERSION file. Null when the folder is missing. */
export function installed(dir) {
  if (!existsSync(dir)) return null;
  return walk(dir).filter((f) => f !== "VERSION").map((f) => [f, read(join(dir, f))]);
}

/** How an installed copy differs from what would be installed: null when it is current, otherwise
 *  the first differing path in path order and what is wrong with it. */
export function compare(dir, files, stamp) {
  const have = installed(dir);
  if (!have) return { path: null, why: "missing" };
  const want = new Map(files);
  const got = new Map(have);
  const paths = [...new Set([...want.keys(), ...got.keys()])].sort();
  for (const p of paths) {
    if (!got.has(p)) return { path: p, why: "not installed" };
    if (!want.has(p)) return { path: p, why: "not in the source" };
    if (lf(got.get(p)) !== lf(want.get(p))) return { path: p, why: "edited or behind" };
  }
  const v = join(dir, "VERSION");
  if (!existsSync(v)) return { path: "VERSION", why: "missing" };
  if (read(v) !== stamp) return { path: "VERSION", why: "a different stamp (same files, other source)" };
  return null;
}

/** Install, or with check, compare. Returns the exit code; writes its lines through `say`. */
export function run({ repo, project, check = false, root = here, say = console.log }) {
  const { files, stamp } = build(project, root);
  let ok = true;
  for (const dir of targets(repo)) {
    if (check) {
      const diff = compare(dir, files, stamp);
      if (!diff) say(`current  ${dir}`);
      else if (diff.why === "missing" && diff.path === null) say(`missing  ${dir}`);
      else say(`differs  ${dir}\n  first: ${diff.path} (${diff.why})`);
      ok &&= !diff;
      continue;
    }
    rmSync(dir, { recursive: true, force: true });
    for (const [rel, text] of files) {
      mkdirSync(dirname(join(dir, rel)), { recursive: true });
      writeFileSync(join(dir, rel), text);
    }
    writeFileSync(join(dir, "VERSION"), stamp);
    say(`installed jstack ${version(root)} for ${project}: ${files.length + 1} files in ${dir}`);
  }
  return ok ? 0 : 1;
}

const USAGE = "usage: node install.mjs <repo> [--project NAME] [--check]\n       node install.mjs --list";

function main(argv, say = console.log, err = console.error) {
  let repo = null, project = null, check = false, list = false, bad = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--project") project = argv[++i] ?? "";
    else if (a === "--check") check = true;
    else if (a === "--list") list = true;
    else if (a.startsWith("--") || repo !== null) bad = true;
    else repo = resolve(a);
  }
  if (list && !bad && repo === null && !check && project === null) {
    for (const a of adapters()) {
      const own = a.files.length ? `  + ${a.files.length} in projects/${a.name}/: ${a.files.join(", ")}` : "";
      say(`${a.name.padEnd(12)} ${a.title}${own}`);
    }
    return 0;
  }
  if (bad || list || !repo || !existsSync(repo) || project === "") {
    err(USAGE);
    return 2;
  }
  project ??= basename(repo).toLowerCase();
  return run({ repo, project, check, say });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exit(main(process.argv.slice(2)));
  } catch (e) {
    console.error(String(e.message || e));
    process.exit(2);
  }
}
