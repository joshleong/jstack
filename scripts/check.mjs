#!/usr/bin/env node
// Check the source: node scripts/check.mjs
// Every file a skill file names exists, every file under skill/ is reachable from SKILL.md, no
// file under skill/ names a product repository, and house-style marks (long dashes, unknown dials)
// are absent. Exit 1 with one line per fault.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skill = join(root, "skill");
const walk = (dir, under = "") => readdirSync(join(dir, under)).flatMap((n) => {
  const rel = under ? `${under}/${n}` : n;
  return statSync(join(dir, rel)).isDirectory() ? walk(dir, rel) : [rel];
});
const files = walk(skill);
const md = files.filter((f) => f.endsWith(".md"));
const faults = [];
const dials = new Set([...readFileSync(join(root, "dials.toml"), "utf8").matchAll(/^\[([a-z_]+)\]/gm)].map((m) => m[1]));
const product = /C:\Dev\|apps\/(client|server)\/|packages\/(ui|protocol)\/|docs\/plan\.json|SPEC\.md|src-tauri/;
const refs = new Map();
const TOP = ["playbooks", "skills", "principles", "design", "model", "agents", "references"];

for (const f of md) {
  const text = readFileSync(join(skill, f), "utf8");
  const here = posix.dirname(f);
  const out = new Set();
  // paths in backticks or markdown links that look like files of this skill
  for (const m of text.matchAll(/`([A-Za-z0-9_./-]+\.(?:md|mjs|sh|ts|tsv|toml))`|\]\(([^)#\s]+\.(?:md|mjs|sh|ts|tsv))(?:#[^)]*)?\)/g)) {
    const p = (m[1] ?? m[2]).replace(/^\.\//, "");
    if (/^(https?:|~|\/|[A-Za-z]:)/.test(p) || p.includes("<") || p.includes("*")) continue;
    const first = p.split("/")[0];
    const candidates = [posix.normalize(posix.join(here, p)), posix.normalize(p)];
    const hit = candidates.find((c) => files.includes(c));
    if (hit) out.add(hit);
    else if (TOP.includes(first) || p.startsWith("../") || ["worker.md", "harness.md", "writing.md", "SKILL.md"].includes(p)) {
      if (first === "project" || p === "project.md") continue;
      faults.push(`${f}: names ${p}, which does not exist`);
    }
  }
  refs.set(f, out);
  if (/[\u2014\u2013]/.test(text)) faults.push(`${f}: has a long dash`);
  for (const m of text.matchAll(/\{\{([^}]*)\}\}/g)) if (!dials.has(m[1])) faults.push(`${f}: {{${m[1]}}} is not a dial`);
  if (f !== "SKILL.md" && /^---\r?\n/.test(text)) faults.push(`${f}: has front matter`);
  const pm = product.exec(text);
  if (pm && !f.startsWith("skills/statechart/scripts/")) faults.push(`${f}: names a product repository (${pm[0]})`);
}
// reachability from SKILL.md
const seen = new Set(["SKILL.md"]);
const queue = ["SKILL.md"];
while (queue.length) for (const n of refs.get(queue.pop()) ?? []) if (!seen.has(n)) { seen.add(n); if (n.endsWith(".md")) queue.push(n); }
for (const f of md) if (!seen.has(f)) faults.push(`${f}: nothing reachable from SKILL.md names it`);

for (const line of faults) console.log(line);
console.log(`${md.length} files, ${faults.length} faults`);
process.exit(faults.length ? 1 : 0);
