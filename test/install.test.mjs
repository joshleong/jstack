// Tests for install.mjs. Run: node --test test/
// Each test builds a small source tree in a temporary folder, so the tests do not depend on what
// skill/ holds at the moment; the last two read the real source.

import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { adapters, build, compare, dials, digest, render, run } from "../install.mjs";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const installer = join(repoRoot, "install.mjs");
const open = "{" + "{";
const shut = "}" + "}";
const dial = (name) => `${open}${name}${shut}`;

function put(root, files) {
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, rel)), { recursive: true });
    writeFileSync(join(root, rel), text);
  }
}

/** A source tree like this repository's, small enough to reason about. */
function fixture({ own = true } = {}) {
  const root = mkdtempSync(join(tmpdir(), "jstack-src-"));
  put(root, {
    "jstack.toml": 'name = "jstack"\nversion = "2.0.0"\n',
    "dials.toml": "[look_rounds]\nvalue = 3\nmin = 1\nmax = 6\n\n[score_target]\nvalue = 8\n",
    "LICENSE-pstack": "MIT, Lauren Tan\n",
    "README.md": "not installed\n",
    "projects/_template.md": "# This project: NAME\n",
    "projects/demo.md": "# This project: Demo\r\n\r\nA demo.\r\n",
    "projects/other.md": "# This project: Other\n",
    "skill/SKILL.md": `# jstack\n\nLook ${dial("look_rounds")} times.\n`,
    "skill/design/taste.md": "# Taste\n",
  });
  if (own) {
    put(root, {
      "projects/demo/playbooks/board.md": `# Board\n\nScore ${dial("score_target")}.\n`,
      "projects/demo/design.md": "# Demo design\n",
    });
  }
  return root;
}

function target() {
  const repo = mkdtempSync(join(tmpdir(), "jstack-repo-"));
  mkdirSync(join(repo, ".agents", "skills"), { recursive: true });
  return repo;
}

const quiet = () => {
  const lines = [];
  return { say: (s) => lines.push(s), lines };
};

test("render writes each dial and refuses an unknown one", () => {
  assert.equal(render(`a ${dial("x")} b ${dial("x")}`, { x: "4" }, "f.md"), "a 4 b 4");
  assert.throws(() => render(dial("nope"), {}, "f.md"), /f\.md: no dial named nope/);
  assert.equal(render("no dials { here }", {}, "f.md"), "no dials { here }");
});

test("dials reads one whole-number value a table", () => {
  const text = "[a_b]\nvalue = 3\nmin = 1\n\n# note\n[c]\r\nvalue=12\r\nwhat = \"value = 9\"\n";
  assert.deepEqual(dials(text), { a_b: "3", c: "12" });
});

test("digest is stable, order-free and blind to carriage returns", () => {
  // Pinned: Control computes the same value (control_core::jstack::digest), and jstack 1.0's
  // installer gave c153c17eba15 for this input too.
  assert.equal(digest([["b.md", "two\r\nlines\n"], ["a.md", "one"]]), "c153c17eba15");
  assert.equal(digest([["a.md", "one"], ["b.md", "two\nlines\n"]]), "c153c17eba15");
  assert.equal(digest([]), "e3b0c44298fc");
  assert.notEqual(digest([["a.md", "one"]]), digest([["a.md", "one "]]));
  assert.notEqual(digest([["a.md", "x"]]), digest([["b.md", "x"]]));
});

test("build installs the adapter, its own folder as project/, licences and the skill", () => {
  const root = fixture();
  try {
    const { files, stamp } = build("demo", root);
    const map = new Map(files);
    assert.deepEqual([...map.keys()], [
      "LICENSE-pstack",
      "SKILL.md",
      "design/taste.md",
      "project.md",
      "project/design.md",
      "project/playbooks/board.md",
    ]);
    assert.equal(map.get("SKILL.md"), "# jstack\n\nLook 3 times.\n");
    assert.equal(map.get("project/playbooks/board.md"), "# Board\n\nScore 8.\n");
    assert.equal(map.get("project.md"), "# This project: Demo\n\nA demo.\n");
    assert.ok(!map.has("README.md"));
    assert.match(stamp, /^version = "2\.0\.0"\nproject = "demo"\nsource = "[0-9a-f]{12}"\ninstalled = "[0-9a-f]{12}"\n$/);
    assert.equal(/installed = "([0-9a-f]+)"/.exec(stamp)[1], digest(files));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("the source digest covers the adapter, its folder, the dials and the skill, in 1.0's form", () => {
  const root = fixture();
  try {
    const source = /source = "([0-9a-f]+)"/.exec(build("demo", root).stamp)[1];
    const expected = digest([
      ["dials.toml", readFileSync(join(root, "dials.toml"), "utf8")],
      ["projects/demo.md", readFileSync(join(root, "projects/demo.md"), "utf8")],
      ["projects/demo/design.md", "# Demo design\n"],
      ["projects/demo/playbooks/board.md", `# Board\n\nScore ${dial("score_target")}.\n`],
      ["skill/SKILL.md", `# jstack\n\nLook ${dial("look_rounds")} times.\n`],
      ["skill/design/taste.md", "# Taste\n"],
    ]);
    assert.equal(source, expected);
    writeFileSync(join(root, "projects/demo/design.md"), "# Demo design, changed\n");
    const changed = /source = "([0-9a-f]+)"/.exec(build("demo", root).stamp)[1];
    assert.notEqual(changed, source);
    // Another project's folder, the README and the licences are not part of this one's source.
    put(root, { "projects/other/x.md": "# x\n", "README.md": "changed\n", "LICENSE-pstack": "changed\n" });
    assert.equal(/source = "([0-9a-f]+)"/.exec(build("demo", root).stamp)[1], changed);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a project with no folder of its own installs exactly what 1.0 installed", () => {
  const root = fixture({ own: false });
  try {
    const { files, stamp } = build("demo", root);
    assert.deepEqual(files.map(([p]) => p), ["LICENSE-pstack", "SKILL.md", "design/taste.md", "project.md"]);
    const source = digest([
      ["dials.toml", readFileSync(join(root, "dials.toml"), "utf8")],
      ["projects/demo.md", readFileSync(join(root, "projects/demo.md"), "utf8")],
      ["skill/SKILL.md", readFileSync(join(root, "skill/SKILL.md"), "utf8")],
      ["skill/design/taste.md", "# Taste\n"],
    ]);
    assert.ok(stamp.includes(`source = "${source}"`));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("an unknown project is refused and the known ones are named", () => {
  const root = fixture();
  try {
    assert.throws(() => build("nope", root), /no adapter projects\/nope\.md\. Known: demo, other\./);
    assert.throws(() => build("../demo", root), /no adapter/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("adapters lists each adapter with its title and its own files", () => {
  const root = fixture();
  try {
    assert.deepEqual(adapters(root), [
      { name: "demo", title: "Demo", files: ["design.md", "playbooks/board.md"] },
      { name: "other", title: "Other", files: [] },
    ]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a round trip: install into .claude and .agents, then check is current", () => {
  const root = fixture();
  const repo = target();
  try {
    const out = quiet();
    assert.equal(run({ repo, project: "demo", root, say: out.say }), 0);
    for (const dir of [join(repo, ".claude/skills/jstack"), join(repo, ".agents/skills/jstack")]) {
      assert.equal(readFileSync(join(dir, "project/playbooks/board.md"), "utf8"), "# Board\n\nScore 8.\n");
      assert.ok(existsSync(join(dir, "VERSION")));
    }
    const check = quiet();
    assert.equal(run({ repo, project: "demo", root, check: true, say: check.say }), 0);
    assert.equal(check.lines.filter((l) => l.startsWith("current")).length, 2);
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(repo, { recursive: true, force: true });
  }
});

test("check after an edit names the first file that differs", () => {
  const root = fixture();
  const repo = target();
  try {
    run({ repo, project: "demo", root, say: () => {} });
    const dir = join(repo, ".claude/skills/jstack");
    writeFileSync(join(dir, "project/playbooks/board.md"), "# Board\n\nScore 9.\n");
    writeFileSync(join(dir, "design/taste.md"), "# Taste, edited\n");
    const out = quiet();
    assert.equal(run({ repo, project: "demo", root, check: true, say: out.say }), 1);
    const text = out.lines.join("\n");
    assert.match(text, /differs {2}.*\.claude.skills.jstack\n {2}first: design\/taste\.md \(edited or behind\)/);
    assert.match(text, /current {2}.*\.agents.skills.jstack/);

    const { files, stamp } = build("demo", root);
    writeFileSync(join(dir, "design/taste.md"), "# Taste\n");
    assert.deepEqual(compare(dir, files, stamp), { path: "project/playbooks/board.md", why: "edited or behind" });
    writeFileSync(join(dir, "project/playbooks/board.md"), "# Board\n\nScore 8.\n");
    assert.equal(compare(dir, files, stamp), null);

    writeFileSync(join(dir, "project/extra.md"), "x\n");
    assert.deepEqual(compare(dir, files, stamp), { path: "project/extra.md", why: "not in the source" });
    rmSync(join(dir, "project/extra.md"));
    rmSync(join(dir, "project/design.md"));
    assert.deepEqual(compare(dir, files, stamp), { path: "project/design.md", why: "not installed" });
    writeFileSync(join(dir, "project/design.md"), "# Demo design\r\n");
    assert.equal(compare(dir, files, stamp), null, "carriage returns alone are not a difference");

    writeFileSync(join(root, "dials.toml"), "[look_rounds]\nvalue = 3\n\n[score_target]\nvalue = 8\n# a note\n");
    const moved = build("demo", root);
    assert.deepEqual(compare(dir, moved.files, moved.stamp), { path: "VERSION", why: "a different stamp (same files, other source)" });
    assert.deepEqual(compare(join(repo, "nowhere"), files, stamp), { path: null, why: "missing" });
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(repo, { recursive: true, force: true });
  }
});

test("install replaces the old copy, so a removed file does not linger", () => {
  const root = fixture();
  const repo = target();
  try {
    run({ repo, project: "demo", root, say: () => {} });
    rmSync(join(root, "projects/demo/design.md"));
    run({ repo, project: "demo", root, say: () => {} });
    assert.ok(!existsSync(join(repo, ".claude/skills/jstack/project/design.md")));
    assert.equal(run({ repo, project: "demo", root, check: true, say: () => {} }), 0);
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(repo, { recursive: true, force: true });
  }
});

test("the command line: --list, usage errors, and --check against a temp copy", () => {
  const list = spawnSync(process.execPath, [installer, "--list"], { encoding: "utf8" });
  assert.equal(list.status, 0, list.stderr);
  for (const name of ["foundation", "control", "vision", "creation", "airform", "homeform", "metalform"]) {
    assert.match(list.stdout, new RegExp(`^${name} `, "m"));
  }
  assert.match(list.stdout, /^foundation .*projects\/foundation\/: .*playbooks\/board\.md/m);
  assert.equal(spawnSync(process.execPath, [installer], { encoding: "utf8" }).status, 2);
  assert.equal(spawnSync(process.execPath, [installer, "--bogus"], { encoding: "utf8" }).status, 2);

  const repo = target();
  try {
    const miss = spawnSync(process.execPath, [installer, repo, "--project", "foundation", "--check"], { encoding: "utf8" });
    assert.equal(miss.status, 1);
    assert.match(miss.stdout, /^missing /m);
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});

test("every adapter in this repository builds against the real skill", () => {
  for (const { name } of adapters()) {
    const { files } = build(name);
    const map = new Map(files);
    assert.ok(map.has("project.md"), name);
    assert.ok(map.has("SKILL.md"), name);
    const left = new RegExp(`${open.replace(/\{/g, "\\{")}[a-z_]+${shut.replace(/\}/g, "\\}")}`);
    for (const [path, text] of files) assert.ok(!left.test(text), `${name}: ${path} still holds a dial`);
  }
});
