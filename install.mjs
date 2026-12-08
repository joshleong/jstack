#!/usr/bin/env node
// Install jstack into a repository: node install.mjs <repo> [--project NAME] [--check]
//
// Writes <repo>/.claude/skills/jstack (and <repo>/.agents/skills/jstack where that folder exists)
// from skill/, with each {{dial}} replaced by its value from dials.toml, the project's adapter as
// project.md, and a VERSION file. --check writes nothing and exits 1 when the installed copy is
// not what this source would install. No dependencies; nothing is fetched.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const lf = (s) => s.replace(/\r/g, "");
const read = (p) => lf(readFileSync(p, "utf8"));

/** Every file under `dir`, as forward-slash paths relative to it, sorted. */
function walk(dir, under = "") {
  let out = [];
  for (const name of readdirSync(join(dir, under)).sort()) {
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
  for (const [path, text] of [...files].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))) {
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

function version() {
  const m = /^version\s*=\s*"([^"]+)"/m.exec(read(join(here, "jstack.toml")));
  if (!m) throw new Error("jstack.toml has no version");
  return m[1];
}

/** The files this source installs for a project, and the digest of what they were made from. */
export function build(project) {
  const adapter = join(here, "projects", `${project}.md`);
  if (!/^[a-z0-9-]+$/.test(project) || !existsSync(adapter)) {
    const known = readdirSync(join(here, "projects")).filter((f) => !f.startsWith("_")).map((f) => f.replace(/\.md$/, ""));
    throw new Error(`no adapter projects/${project}.md. Known: ${known.join(", ")}. Copy projects/_template.md to add one.`);
  }
  const values = dials(read(join(here, "dials.toml")));
  const source = [["dials.toml", read(join(here, "dials.toml"))], [`projects/${project}.md`, read(adapter)]];
  const out = [["project.md", read(adapter)], ["LICENSE-pstack", read(join(here, "LICENSE-pstack"))]];
  for (const rel of walk(join(here, "skill"))) {
    const text = read(join(here, "skill", rel));
    source.push([`skill/${rel}`, text]);
    out.push([rel, render(text, values, rel)]);
  }
  const stamp = `version = "${version()}"\nproject = "${project}"\nsource = "${digest(source)}"\ninstalled = "${digest(out)}"\n`;
  return { files: out, stamp };
}

function installed(dir) {
  if (!existsSync(dir)) return null;
  return walk(dir).filter((f) => f !== "VERSION").map((f) => [f, read(join(dir, f))]);
}

function main(argv) {
  let repo = null, project = null, check = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--project") project = argv[++i];
    else if (argv[i] === "--check") check = true;
    else if (!argv[i].startsWith("--") && !repo) repo = resolve(argv[i]);
    else repo = "";
  }
  if (!repo || !existsSync(repo)) {
    console.error("usage: node install.mjs <repo> [--project NAME] [--check]");
    return 2;
  }
  project ??= basename(repo).toLowerCase();
  const { files, stamp } = build(project);
  const targets = [join(repo, ".claude", "skills", "jstack")];
  if (existsSync(join(repo, ".agents", "skills"))) targets.push(join(repo, ".agents", "skills", "jstack"));

  if (check) {
    let ok = true;
    for (const dir of targets) {
      const have = installed(dir);
      const same = have && digest(have) === digest(files) && existsSync(join(dir, "VERSION")) && read(join(dir, "VERSION")) === stamp;
      console.log(`${same ? "current" : have ? "differs" : "missing"}  ${dir}`);
      ok &&= !!same;
    }
    return ok ? 0 : 1;
  }
  for (const dir of targets) {
    rmSync(dir, { recursive: true, force: true });
    for (const [rel, text] of files) {
      mkdirSync(dirname(join(dir, rel)), { recursive: true });
      writeFileSync(join(dir, rel), text);
    }
    writeFileSync(join(dir, "VERSION"), stamp);
    console.log(`installed jstack ${version()} for ${project}: ${files.length + 1} files in ${dir}`);
  }
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exit(main(process.argv.slice(2)));
  } catch (e) {
    console.error(String(e.message || e));
    process.exit(2);
  }
}
