// Measures Foundation's design language in code. Read-only.
// Run: node measure.mjs C:/Dev/Foundation <outdir>
// Scans every .css and .tsx under apps/client/src and packages/ui/src.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.argv[2] ?? "C:/Dev/Foundation";
const OUT = process.argv[3] ?? ".";
const DIRS = ["apps/client/src", "packages/ui/src"];
const TOKENS = "packages/ui/src/tokens.css";

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = DIRS.flatMap((d) => walk(join(ROOT, d))).map((f) => relative(ROOT, f).split(sep).join("/"));
const cssFiles = files.filter((f) => f.endsWith(".css"));
const tsxFiles = files.filter((f) => f.endsWith(".tsx"));
const tsFiles = files.filter((f) => /\.(ts|tsx|js|mjs)$/.test(f) && !/\.test\./.test(f));
const read = (f) => readFileSync(join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
const blank = (m) => m.replace(/[^\n]/g, " ");
// blank comments, string bodies and url() bodies so braces and semicolons inside them do not count
const cleanCss = (s) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/url\((?:[^()"']|"[^"]*"|'[^']*')*\)/g, (m) => "url(" + blank(m.slice(4, -1)) + ")")
    .replace(/"[^"\n]*"|'[^'\n]*'/g, (m) => m[0] + blank(m.slice(1, -1)) + m[0]);
const lineOf = (src, at) => src.slice(0, at).split("\n").length;

/** every declaration with its selector and the at-rule stack round it */
function decls(src) {
  const out = [];
  const stack = [];
  let start = 0;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") {
      stack.push(src.slice(start, i).trim().replace(/\s+/g, " "));
      start = i + 1;
    } else if (ch === ";" || ch === "}") {
      const body = src.slice(start, i);
      const colon = body.indexOf(":");
      const sels = stack.filter((s) => !s.startsWith("@"));
      const sel = sels[sels.length - 1];
      if (colon > 0 && sel !== undefined && !/[{}]/.test(body)) {
        const lead = body.length - body.trimStart().length;
        const prop = body.slice(0, colon).trim().toLowerCase();
        if (/^[-a-z]+$/.test(prop))
          out.push({ selector: sel, ats: stack.filter((s) => s.startsWith("@")), prop, value: body.slice(colon + 1).trim(), line: lineOf(src, start + lead) });
      }
      if (ch === "}") stack.pop();
      start = i + 1;
    }
  }
  return out;
}

const SPACE = new Set([0, 1, 2, 4, 8, 12, 16, 24, 32]); // 1 px allowed for hairline corrections
const TEXT = new Set([11, 12, 13, 14, 16, 20, 24, 32, 40]);
const RADII = new Set([0, 3, 5, 8, 999]);
const pxs = (v) => [...v.replace(/var\([^)]*\)/g, "").matchAll(/(-?\d*\.?\d+)px/g)].map((m) => Math.abs(Number(m[1])));
const HEX = /(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const FN = /(?<![\w-])(?:rgba?|hsla?)\(/g;
const NAMED = /(?<![\w-])(white|black|red|blue|green|gray|grey|silver|orange|yellow)(?![\w-])/g;

const all = [];
for (const f of cssFiles) for (const d of decls(cleanCss(read(f)))) all.push({ file: f, ...d });
const comp = all.filter((d) => d.file !== TOKENS);

// ---------- raw values by class ----------
const byClass = {};
const add = (cls, d, val) => (byClass[cls] ??= []).push({ file: d.file, line: d.line, selector: d.selector, prop: d.prop, val });
for (const d of comp) {
  const v = d.value;
  const isMask = /mask/.test(d.prop);
  if (!isMask && !d.prop.startsWith("--")) {
    for (const m of [...v.matchAll(HEX), ...v.matchAll(FN)]) add("colour", d, m[0]);
    if (!/^(font|font-family|content|grid-template-areas|animation-name|transition-property|will-change)$/.test(d.prop)) for (const m of v.matchAll(NAMED)) add("colour-named", d, m[0]);
  }
  if (/^border(-[a-z]+)*-radius$/.test(d.prop)) for (const n of pxs(v)) if (!RADII.has(n)) add("radius", d, n + "px");
  if (/^(box-shadow|text-shadow|filter|drop-shadow)$/.test(d.prop) && /\d+(\.\d+)?px/.test(v.replace(/var\([^)]*\)/g, "")) && !/^var\(--shadow[-\w]*\)$/.test(v)) add("shadow", d, v.slice(0, 80));
  if (/backdrop-filter|^filter$/.test(d.prop)) for (const m of v.replace(/var\([^)]*\)/g, "").matchAll(/blur\(([^)]*)\)/g)) add("blur", d, m[1]);
  if (/^(padding|margin|gap|row-gap|column-gap)(-(top|right|bottom|left|inline|block)(-(start|end))?)?$/.test(d.prop))
    for (const n of pxs(v)) { add("space-raw", d, n); if (!SPACE.has(n)) add("space-offscale", d, n); }
  if (d.prop === "font-size") for (const n of pxs(v)) { add("font-size-raw", d, n); if (!TEXT.has(n)) add("font-size-offscale", d, n); }
  if (d.prop === "font") { const m = v.replace(/var\([^)]*\)/g, "VAR").match(/(?:^|\s)(\d*\.?\d+)px/); if (m) { const n = Number(m[1]); add("font-size-raw", d, n); if (!TEXT.has(n)) add("font-size-offscale", d, n); } }
  if (d.prop === "font-weight" || d.prop === "font") { const m = v.match(/(?:^|\s)([1-9]00)(?:\s|$)/); if (m) add("weight", d, m[1]); }
  if (/^(transition|animation)(-duration|-delay)?$/.test(d.prop)) for (const m of v.replace(/var\([^)]*\)/g, "").matchAll(/(?<![\w.-])(\d*\.?\d+)(ms|s)(?![\w-])/g)) add("duration", d, m[1] + m[2]);
  if (/^(transition|animation)(-timing-function)?$/.test(d.prop)) {
    const vv = v.replace(/var\([^)]*\)/g, "");
    for (const m of vv.matchAll(/cubic-bezier\([^)]*\)|(?<![\w-])(ease-in-out|ease-in|ease-out|ease|linear|steps\([^)]*\))(?![\w-])/g)) add("easing", d, m[0]);
  }
  if (d.prop === "z-index") add("z-index", d, v);
  if (/!important/.test(v)) add("important", d, d.prop);
}

const csv = (rows, cols) => [cols.join(","), ...rows.map((r) => cols.map((c) => { const s = String(r[c] ?? ""); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(","))].join("\n") + "\n";
const tally = (arr, key) => { const m = new Map(); for (const x of arr) m.set(key(x), (m.get(key(x)) ?? 0) + 1); return [...m].sort((a, b) => b[1] - a[1]); };

let summary = "# Raw values in component CSS (apps/client/src/**/*.css and packages/ui/src except tokens.css)\n";
summary += `css files ${cssFiles.length}, tsx files ${tsxFiles.length}, declarations scanned ${comp.length}\n\n`;
for (const [cls, rows] of Object.entries(byClass)) {
  summary += `## ${cls}: ${rows.length}\n`;
  summary += "worst files: " + tally(rows, (r) => r.file).slice(0, 8).map(([f, n]) => `${f} ${n}`).join("; ") + "\n";
  summary += "commonest values: " + tally(rows, (r) => r.val).slice(0, 16).map(([v, n]) => `${v} x${n}`).join("; ") + "\n";
  summary += `distinct values: ${new Set(rows.map((r) => r.val)).size}\n\n`;
  writeFileSync(join(OUT, `raw-${cls}.csv`), csv(rows, ["file", "line", "selector", "prop", "val"]));
}

// raw shadows split: a ring (every layer is 0 0 0 Npx, an edge drawn as a shadow) or an elevation
{
  const sh = (byClass.shadow ?? []).map((r) => comp.find((d) => d.file === r.file && d.line === r.line && d.prop === r.prop)).filter(Boolean);
  const layers = (v) => v.split(/,(?![^(]*\))/).map((x) => x.trim());
  const isRing = (l) => /^var\(--shadow[-\w]*\)$/.test(l) || /^(inset\s+)?0(px)? 0(px)? 0(px)? [\d.]+px\b/.test(l) || /^(inset\s+)?0(px)? 0(px)? 0(px)? var\(/.test(l) || l === "none";
  const rings = sh.filter((d) => d.prop === "box-shadow" && layers(d.value).every(isRing));
  const ringW = tally(rings.flatMap((d) => layers(d.value).map((l) => (l.match(/^(?:inset\s+)?0(?:px)? 0(?:px)? 0(?:px)? ([\d.]+px)/) ?? [])[1]).filter(Boolean)), (x) => x);
  summary += `## raw box-shadows that are only rings (0 0 0 Npx: an edge drawn as a shadow): ${rings.length} of ${sh.length}; ring widths: ${ringW.map(([w, n]) => `${w} x${n}`).join("; ")}\n\n`;
}

// per-file table of every class
const perFile = {};
for (const [cls, rows] of Object.entries(byClass)) for (const r of rows) ((perFile[r.file] ??= { file: r.file })[cls] = (perFile[r.file][cls] ?? 0) + 1);
const classes = Object.keys(byClass);
const pf = Object.values(perFile).map((r) => ({ ...r, total: classes.filter((c) => !/-raw$/.test(c)).reduce((s, c) => s + (r[c] ?? 0), 0) })).sort((a, b) => b.total - a.total);
writeFileSync(join(OUT, "raw-by-file.csv"), csv(pf, ["file", "total", ...classes]));

// ---------- tokens ----------
const tokSrc = cleanCss(read(TOKENS));
const defined = [...new Set([...tokSrc.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))];
const uses = new Map();
const localDefs = new Map();
for (const f of files.filter((f) => /\.(css|tsx?|jsx?|mjs)$/.test(f))) {
  const s = read(f);
  for (const m of s.matchAll(/var\(\s*(--[\w-]+)/g)) uses.set(m[1], (uses.get(m[1]) ?? 0) + (f === TOKENS ? 0 : 1));
  for (const m of s.matchAll(/["'`](--[\w-]+)["'`]/g)) uses.set(m[1], (uses.get(m[1]) ?? 0) + 1); // setProperty("--x") and style keys
  if (f !== TOKENS && f.endsWith(".css")) for (const m of cleanCss(s).matchAll(/(--[\w-]+)\s*:/g)) { const e = localDefs.get(m[1]) ?? new Set(); e.add(f); localDefs.set(m[1], e); }
}
const tokRows = defined.map((t) => ({ token: t, uses_outside_tokens_css: uses.get(t) ?? 0 })).sort((a, b) => a.uses_outside_tokens_css - b.uses_outside_tokens_css);
writeFileSync(join(OUT, "token-use.csv"), csv(tokRows, ["token", "uses_outside_tokens_css"]));
const internalRefs = new Map(); for (const m of tokSrc.matchAll(/var\(\s*(--[\w-]+)/g)) internalRefs.set(m[1], (internalRefs.get(m[1]) ?? 0) + 1);
const unused = tokRows.filter((r) => r.uses_outside_tokens_css === 0);
summary += `## tokens defined in tokens.css: ${defined.length}\nnever used outside tokens.css: ${unused.length}: ${unused.map((r) => r.token + (internalRefs.get(r.token) ? "(used inside tokens.css)" : "")).join(", ")}\n\n`;
const localRows = [...localDefs].map(([t, fs]) => ({ prop: t, files: fs.size, where: [...fs].slice(0, 4).join(" ") })).sort((a, b) => b.files - a.files);
writeFileSync(join(OUT, "local-custom-properties.csv"), csv(localRows, ["prop", "files", "where"]));
summary += `## custom properties declared in component CSS (not tokens.css): ${localRows.length} distinct\n\n`;
const undefinedUsed = [...uses].filter(([t]) => !defined.includes(t) && !localDefs.has(t)).map(([t, n]) => `${t} x${n}`);
summary += `## var() names used but declared in no CSS file (set from script, or typos): ${undefinedUsed.length}\n${undefinedUsed.slice(0, 80).join(", ")}\n\n`;

// night coverage of colour tokens: a colour token with no night value
const rootBlock = tokSrc.match(/:root,\s*\.f-day,\s*\.f-night,\s*\.f-paper\s*\{([\s\S]*?)\n\}/)[1];
const tokDecl = [...rootBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => ({ t: m[1], v: m[2].replace(/\s+/g, " ") }));
const colourish = tokDecl.filter((d) => /#|rgb|color-mix|shadow|scrim|glass|ring|viz/.test(d.v + d.t) && !/^--(font|text|space|radius|h-|dur|ease|track|note|touch)/.test(d.t));
const noNight = colourish.filter((d) => !/--night|var\(--color|var\(--glass|var\(--viz/.test(d.v));
summary += `## colour, shadow and glass tokens in the root block: ${colourish.length}; with no night value and no token inside (same in both rooms): ${noNight.length}\n${noNight.map((d) => `${d.t}: ${d.v.slice(0, 90)}`).join("\n")}\n\n`;

// near duplicates among two-room colour tokens (rgb distance in day and in night)
const hex = (h) => { h = h.replace("#", ""); if (h.length === 3) h = [...h].map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const pairs = tokDecl.map((d) => ({ t: d.t, m: d.v.match(/color-mix\(in srgb, (#[0-9a-f]{3,6}) calc\(var\(--night(?:-hard)?\) \* 100%\), (#[0-9a-f]{3,6})\)/i) })).filter((x) => x.m).map((x) => ({ t: x.t, night: hex(x.m[1]), day: hex(x.m[2]) }));
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const near = [];
for (let i = 0; i < pairs.length; i++) for (let j = i + 1; j < pairs.length; j++) { const dd = dist(pairs[i].day, pairs[j].day), dn = dist(pairs[i].night, pairs[j].night); if (dd < 40 || dn < 40) near.push({ a: pairs[i].t, b: pairs[j].t, day_rgb_distance: dd.toFixed(1), night_rgb_distance: dn.toFixed(1) }); }
near.sort((x, y) => Math.min(x.day_rgb_distance, x.night_rgb_distance) - Math.min(y.day_rgb_distance, y.night_rgb_distance));
writeFileSync(join(OUT, "near-duplicate-colour-tokens.csv"), csv(near, ["a", "b", "day_rgb_distance", "night_rgb_distance"]));

// ---------- treatments: focus, selection, hover, borders, scrollbars, menus, buttons, cards ----------
const T = {};
const tset = (k, d, extra = "") => (T[k] ??= []).push({ file: d.file, line: d.line, selector: d.selector.slice(0, 140), prop: d.prop, val: (d.value + extra).replace(/\s+/g, " ").slice(0, 120) });
const SEL_PICK = /(\.is-(selected|picked|active|current|on|chosen)|\.selected|\.picked|\[aria-selected="?true"?\]|\[data-selected|\[aria-current|\.sel\b|-selected\b|-picked\b)/;
for (const d of comp) {
  const s = d.selector;
  if (/:focus(-visible|-within)?/.test(s) && /^(outline|box-shadow|border(-color)?|outline-offset)$/.test(d.prop)) tset("focus", d);
  if (SEL_PICK.test(s) && /^(outline|box-shadow|border(-[a-z]+)?)$/.test(d.prop) && !/none|^0$/.test(d.value)) tset("selection", d);
  if (/:hover/.test(s)) tset("hover", d, d.ats.some((a) => /hover:\s*hover/.test(a)) ? "  [gated]" : "  [ungated]");
  if (/^border(-(top|right|bottom|left|inline|block)(-(start|end))?)?$/.test(d.prop) && !/^(none|0|0px)$/.test(d.value)) tset("border", d);
  if (/scrollbar/.test(s) || /^scrollbar-/.test(d.prop)) tset("scrollbar", d);
  if (/^outline$/.test(d.prop) && !/none|^0$/.test(d.value)) tset("outline", d);
}
const norm = (v) => v.replace(/\s+/g, " ").replace(/\s*\[(un)?gated\]$/, "").trim();
let tsum = "";
for (const [k, rows] of Object.entries(T)) {
  writeFileSync(join(OUT, `treat-${k}.csv`), csv(rows, ["file", "line", "selector", "prop", "val"]));
  const distinct = tally(rows, (r) => r.prop + ": " + norm(r.val));
  tsum += `## ${k}: ${rows.length} declarations, ${distinct.length} distinct prop:value, in ${new Set(rows.map((r) => r.file)).size} files\n`;
  tsum += "commonest: " + distinct.slice(0, 14).map(([v, n]) => `{${v}} x${n}`).join("; ") + "\n";
  tsum += "files: " + tally(rows, (r) => r.file).slice(0, 10).map(([f, n]) => `${f} ${n}`).join("; ") + "\n\n";
}
const hover = T.hover ?? [];
const hoverRules = new Map(); for (const h of hover) hoverRules.set(h.file + "|" + h.selector + "|" + h.val.endsWith("[gated]"), h.val.endsWith("[gated]"));
tsum += `hover rules (distinct file+selector): ${hoverRules.size}, gated in @media (hover: hover): ${[...hoverRules.values()].filter(Boolean).length}\n`;
const hoverProps = tally(hover, (h) => h.prop); tsum += "properties a hover changes: " + hoverProps.slice(0, 14).map(([p, n]) => `${p} x${n}`).join("; ") + "\n\n";

// widths of borders and outlines (ring weights)
const widths = (rows) => tally(rows.flatMap((r) => (r.val.match(/(\d*\.?\d+)px/) ? [r.val.match(/(\d*\.?\d+)px/)[1] + "px"] : r.val.match(/var\(--ring-w\)/) ? ["var(--ring-w)"] : [])), (x) => x);
tsum += "selection ring weights: " + widths(T.selection ?? []).map(([w, n]) => `${w} x${n}`).join("; ") + "\n";
tsum += "focus ring weights: " + widths(T.focus ?? []).map(([w, n]) => `${w} x${n}`).join("; ") + "\n";
tsum += "border weights: " + widths(T.border ?? []).map(([w, n]) => `${w} x${n}`).join("; ") + "\n";
tsum += "outline weights: " + widths(T.outline ?? []).map(([w, n]) => `${w} x${n}`).join("; ") + "\n\n";

// components: menus, buttons, cards by class name roots
const selectors = [...new Set(comp.map((d) => d.file + "|" + d.selector))];
const classNames = (re) => { const m = new Map(); for (const k of selectors) { const [f, s] = k.split("|"); for (const c of s.matchAll(/\.([a-zA-Z][\w-]*)/g)) if (re.test(c[1])) { const e = m.get(c[1]) ?? new Set(); e.add(f); m.set(c[1], e); } } return m; };
const menus = classNames(/(^|-)menu(-|$)|popover|dropdown|context/i);
const menuRoots = [...menus.keys()].filter((c) => /menu$|popover$|dropdown$/i.test(c));
const buttons = classNames(/(^|-)(btn|button|pill|icon-btn|tool)(-|$)|^f-pill$/i);
const btnRoots = [...buttons.keys()].filter((c) => /(btn|button|pill)$/i.test(c));
tsum += `menu-like classes ending in menu/popover/dropdown: ${menuRoots.length} in ${new Set(menuRoots.flatMap((c) => [...menus.get(c)])).size} files: ${menuRoots.join(" ")}\n\n`;
tsum += `button-like classes ending in btn/button/pill: ${btnRoots.length} in ${new Set(btnRoots.flatMap((c) => [...buttons.get(c)])).size} files\n${btnRoots.join(" ")}\n\n`;
// button chrome variety: for selectors ending in a button class, the (height, radius, padding) they set
const btnSig = new Map();
for (const d of comp) { const last = d.selector.split(",").map((x) => x.trim()); for (const sel of last) { const m = sel.match(/\.([\w-]*(btn|button|pill))(?![\w-])(?![^\s]*\s)/i); if (m && !/:/.test(sel.split(" ").pop() ?? "")) { const k = d.file + "|" + m[1]; const e = btnSig.get(k) ?? {}; if (/^(height|min-height)$/.test(d.prop)) e.h = d.value; if (/^border-radius$/.test(d.prop)) e.r = d.value; if (/^font-size$/.test(d.prop)) e.fs = d.value; if (d.prop === "font") e.fs = d.value; btnSig.set(k, e); } } }
const sigRows = [...btnSig].map(([k, e]) => ({ button: k, height: e.h ?? "", radius: e.r ?? "", font: e.fs ?? "" }));
writeFileSync(join(OUT, "buttons.csv"), csv(sigRows, ["button", "height", "radius", "font"]));
tsum += `button classes with a declared look: ${sigRows.length}; distinct heights: ${tally(sigRows.filter((r) => r.height), (r) => r.height).map(([v, n]) => `${v} x${n}`).join("; ")}\n`;
tsum += `distinct button radii: ${tally(sigRows.filter((r) => r.radius), (r) => r.radius).map(([v, n]) => `${v} x${n}`).join("; ")}\n\n`;
// card chromes: rules whose selector names a card and that set a background + a radius + (shadow or border)
const cardRules = new Map();
for (const d of comp) { if (!/card|tile|sheet\b|panel/i.test(d.selector.split(",")[0].split(" ").pop() ?? "")) continue; const k = d.file + "|" + d.selector; const e = cardRules.get(k) ?? {}; if (/^background(-color)?$/.test(d.prop)) e.bg = d.value; if (d.prop === "border-radius") e.r = d.value; if (d.prop === "box-shadow") e.sh = d.value; if (/^border$/.test(d.prop)) e.b = d.value; cardRules.set(k, e); }
const chromes = [...cardRules].filter(([, e]) => e.bg && e.r && (e.sh || e.b)).map(([k, e]) => ({ rule: k, background: e.bg, radius: e.r, border: e.b ?? "", shadow: (e.sh ?? "").slice(0, 80) }));
writeFileSync(join(OUT, "card-chromes.csv"), csv(chromes, ["rule", "background", "radius", "border", "shadow"]));
tsum += `card/tile/panel rules drawing a full chrome (background+radius+border or shadow): ${chromes.length}; distinct (radius|border|shadow) combos: ${new Set(chromes.map((c) => c.radius + "|" + c.border + "|" + c.shadow)).size}\n\n`;

// hit targets under 24 px: a rule on something pressable that declares width and height both under 24
const sizeOf = (v) => { const m = v.match(/^(\d*\.?\d+)px$/); return m ? Number(m[1]) : null; };
const box = new Map();
for (const d of comp) { if (!/^(width|height|min-width|min-height)$/.test(d.prop)) continue; const k = d.file + "|" + d.selector + "|" + d.ats.join(";"); const e = box.get(k) ?? { file: d.file, line: d.line, selector: d.selector, ats: d.ats.join(";") }; e[d.prop] = d.value; box.set(k, e); }
// the last compound of the selector must name a pressable thing; marks (dots, svgs, counts) are left out
const PRESS = /(btn|button|close|toggle|handle|grip|-x$|check|radio|swatch|pin$|nub|knob|remove|more$|kebab|caret|chev|plus|minus|\[role="?button)/i;
const NOT_PRESS = /spin|hint|dot|svg|count|typing|-n$|mark|span|\bi$|img|ico$|glyph/i;
const lastPart = (sel) => sel.split(",").map((x) => x.trim().split(/\s+|>/).filter(Boolean).pop() ?? "");
const small = [...box.values()].filter((e) => { const w = sizeOf(e["min-width"] ?? e.width ?? ""), h = sizeOf(e["min-height"] ?? e.height ?? ""); return w !== null && h !== null && w < 24 && h < 24 && lastPart(e.selector).some((p) => PRESS.test(p) && !NOT_PRESS.test(p)) && !/::(before|after)|scrollbar/.test(e.selector) && !/pointer:\s*coarse/.test(e.ats); }).map((e) => ({ file: e.file, line: e.line, selector: e.selector.slice(0, 120), width: e["min-width"] ?? e.width, height: e["min-height"] ?? e.height }));
writeFileSync(join(OUT, "small-targets.csv"), csv(small, ["file", "line", "selector", "width", "height"]));
tsum += `possible press targets declared under 24x24 px (selector names a control; excludes pointer:coarse blocks): ${small.length} in ${new Set(small.map((s) => s.file)).size} files; worst: ${tally(small, (s) => s.file).slice(0, 8).map(([f, n]) => `${f} ${n}`).join("; ")}\n`;
tsum += `sizes: ${tally(small, (s) => s.width + "x" + s.height).slice(0, 12).map(([v, n]) => `${v} x${n}`).join("; ")}\n\n`;
const coarse = comp.filter((d) => d.ats.some((a) => /pointer:\s*coarse/.test(a)));
tsum += `declarations inside @media (pointer: coarse): ${coarse.length} in ${new Set(coarse.map((d) => d.file)).size} files\n\n`;

// ---------- motion and reduced motion ----------
const animated = new Set(comp.filter((d) => /^(transition|animation)/.test(d.prop) && !/none/.test(d.value)).map((d) => d.file));
const reduceCss = new Set(cssFiles.filter((f) => /prefers-reduced-motion/.test(read(f))));
const infinite = comp.filter((d) => /^animation/.test(d.prop) && /infinite/.test(d.value));
// an infinite animation is answered when a reduced-motion block in its file stops the same class (animation: none or an iteration count)
const reduceStops = comp.filter((d) => d.ats.some((a) => /prefers-reduced-motion:\s*reduce/.test(a)) && /^animation(-name|-iteration-count|-play-state)?$/.test(d.prop));
const classesOf = (sel) => new Set([...sel.matchAll(/\.([\w-]+)/g)].map((m) => m[1]));
const infiniteReduced = infinite.filter((d) => { const mine = classesOf(d.selector); return reduceStops.some((r) => r.file === d.file && [...classesOf(r.selector)].some((c) => mine.has(c))); });
let msum = `## motion\nCSS files with a transition or animation: ${animated.size}; CSS files with their own prefers-reduced-motion block: ${reduceCss.size} (tokens.css's global block collapses every CSS duration to 1 ms)\n`;
msum += `infinite CSS animations: ${infinite.length} in ${new Set(infinite.map((d) => d.file)).size} files; stopped by a reduced-motion rule naming one of their classes: ${infiniteReduced.length}; under the global rule alone an infinite animation keeps cycling, at 1 ms a cycle, because the global block sets no iteration count\n`;
writeFileSync(join(OUT, "infinite-animations-unanswered.csv"), csv(infinite.filter((d) => !infiniteReduced.includes(d)).map((d) => ({ file: d.file, line: d.line, selector: d.selector.slice(0, 100), val: d.value.slice(0, 80) })), ["file", "line", "selector", "val"]));
// token adoption: for each property family, declarations that use a token against those that write a raw number
const fam = { spacing: /^(padding|margin|gap|row-gap|column-gap)(-[a-z-]+)?$/, radius: /^border(-[a-z]+)*-radius$/, "font-size": /^font-size$/, shadow: /^box-shadow$/, duration: /^(transition|animation)(-duration)?$/, "z-index": /^z-index$/ };
const tokFam = { spacing: /var\(--space-/, radius: /var\(--radius-/, "font-size": /var\(--text-/, shadow: /var\(--shadow-/, duration: /var\(--dur-/, "z-index": /var\(--z/ };
msum += "token adoption (declarations naming a token of the family / declarations writing a raw number):";
for (const [k, re] of Object.entries(fam)) { const ds = comp.filter((d) => re.test(d.prop) || (k === "font-size" && d.prop === "font")); const tok = ds.filter((d) => tokFam[k].test(d.value)).length; const unit = k === "duration" ? /\d(ms|s)\b/ : k === "z-index" ? /-?\d/ : /\d(px|em|rem)\b/; const raw = ds.filter((d) => unit.test(d.value.replace(/var\([^)]*\)/g, ""))).length; msum += ` ${k} ${tok}/${raw};`; }
msum += "\n";
const scriptMotion = []; const scriptReduce = [];
for (const f of tsFiles) { const s = read(f); if (/requestAnimationFrame|from "motion\/react"|\.animate\(/.test(s)) scriptMotion.push(f); if (/prefersReducedMotion|prefers-reduced-motion|useReducedMotion|reducedMotion/.test(s)) scriptReduce.push(f); }
const rafNoReduce = scriptMotion.filter((f) => !scriptReduce.includes(f));
msum += `script files that animate (requestAnimationFrame, motion/react, element.animate): ${scriptMotion.length}; of them, naming reduced motion themselves: ${scriptMotion.filter((f) => scriptReduce.includes(f)).length}\n`;
writeFileSync(join(OUT, "script-motion-without-reduce.txt"), rafNoReduce.join("\n") + "\n");
writeFileSync(join(OUT, "infinite-animations.csv"), csv(infinite.map((d) => ({ file: d.file, line: d.line, selector: d.selector.slice(0, 100), val: d.value.slice(0, 80) })), ["file", "line", "selector", "val"]));

// ---------- night: rules that only hold in one theme ----------
const nightRules = comp.filter((d) => /is-night|\.f-night|data-theme/.test(d.selector));
const nightFiles = tally(nightRules, (d) => d.file);
let nsum = `## theme-specific rules in component CSS\nselectors naming .is-night, .f-night or [data-theme]: ${new Set(nightRules.map((d) => d.file + d.selector)).size} rules, ${nightRules.length} declarations in ${nightFiles.length} files; worst: ${nightFiles.slice(0, 8).map(([f, n]) => `${f} ${n}`).join("; ")}\n`;
writeFileSync(join(OUT, "theme-specific-rules.csv"), csv(nightRules.map((d) => ({ file: d.file, line: d.line, selector: d.selector.slice(0, 140), prop: d.prop, val: d.value.slice(0, 80) })), ["file", "line", "selector", "prop", "val"]));

// ---------- TSX: inline styles, title=, native controls, raw px in style objects ----------
const tsxRows = [];
for (const f of tsxFiles) {
  const s = read(f).replace(/\/\*[\s\S]*?\*\//g, blank);
  const inline = (s.match(/style=\{/g) ?? []).length;
  const title = (s.match(/\stitle=[{"]/g) ?? []).length;
  const select = (s.match(/<select[\s>]/g) ?? []).length;
  const range = (s.match(/type=["']range["']/g) ?? []).length;
  const pxNum = [...s.matchAll(/style=\{\{([^}]*)\}\}/g)].reduce((n, m) => n + (m[1].match(/\b(fontSize|padding|margin|gap|borderRadius|width|height|top|left|right|bottom)\s*:\s*-?\d/g) ?? []).length, 0);
  const rawFont = (s.match(/fontSize\s*:\s*\d/g) ?? []).length;
  const z = (s.match(/zIndex\s*:\s*\d+/g) ?? []).length;
  if (inline || title || select || range || pxNum || z) tsxRows.push({ file: f, inline_style: inline, title_attr: title, native_select: select, range_input: range, numeric_size_in_inline_style: pxNum, fontSize_number: rawFont, zIndex_number: z });
}
tsxRows.sort((a, b) => b.inline_style - a.inline_style);
writeFileSync(join(OUT, "tsx.csv"), csv(tsxRows, ["file", "inline_style", "title_attr", "native_select", "range_input", "numeric_size_in_inline_style", "fontSize_number", "zIndex_number"]));
const sum = (k) => tsxRows.reduce((n, r) => n + r[k], 0);
let xsum = `## TSX\ninline style={...}: ${sum("inline_style")} in ${tsxRows.filter((r) => r.inline_style).length} files; worst: ${tsxRows.slice(0, 8).map((r) => `${r.file} ${r.inline_style}`).join("; ")}\n`;
xsum += `numeric sizes written in inline style objects (fontSize/padding/margin/gap/radius/width/height/insets as numbers): ${sum("numeric_size_in_inline_style")}\n`;
xsum += `title= attributes (the checklist asks for data-tip): ${sum("title_attr")} in ${tsxRows.filter((r) => r.title_attr).length} files; worst: ${[...tsxRows].sort((a, b) => b.title_attr - a.title_attr).slice(0, 6).map((r) => `${r.file} ${r.title_attr}`).join("; ")}\n`;
xsum += `native <select>: ${sum("native_select")} in ${tsxRows.filter((r) => r.native_select).length} files; type="range": ${sum("range_input")}; zIndex numbers in TSX: ${sum("zIndex_number")}\n`;
let dataTip = 0; for (const f of tsxFiles) dataTip += (read(f).match(/data-tip=/g) ?? []).length; xsum += `data-tip= attributes: ${dataTip}\n`;

// z-index ladder
const zs = (byClass["z-index"] ?? []).map((r) => r.val);
const zsum = `## z-index\ndeclarations ${zs.length}, distinct values ${new Set(zs).size}: ${tally(zs.map((v) => ({ v })), (x) => x.v).map(([v, n]) => `${v} x${n}`).join("; ")}\n`;

writeFileSync(join(OUT, "summary.txt"), summary + tsum + msum + nsum + xsum + zsum);
console.log(summary + tsum + msum + nsum + xsum + zsum);
