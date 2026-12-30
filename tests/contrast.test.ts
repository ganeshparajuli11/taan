import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const css = readFileSync(new URL("../registry/taan/taan.css", import.meta.url), "utf8");
const block = (selector: string) => {
  const at = css.indexOf("\n" + selector + " {");
  assert.ok(at >= 0, `missing ${selector}`);
  return Object.fromEntries([...css.slice(at, css.indexOf("}", at)).matchAll(/--t-([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
};
const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const base = block(':root, [data-theme="light"], [data-cloth="makhamali"]');
const dark = block('[data-theme="dark"], .dark');
const cloths: Record<string, Record<string, string>> = { "makhamali light": base, "makhamali dark": { ...base, ...dark } };
for (const c of ["dhara", "sal"]) {
  const own = block(`[data-cloth="${c}"]`);
  cloths[`${c} light`] = { ...base, ...own };
  cloths[`${c} dark`] = { ...base, ...own, ...dark, ...block(`[data-theme="dark"][data-cloth="${c}"], .dark[data-cloth="${c}"]`) };
}
const PAIRS: [string, string, number][] = [
  ...["ground", "cloth"].flatMap((bg) => [
    ...["ink", "soft", "main", "main-deep", "good", "warn", "bad"].map((fg) => [fg, bg, 4.5] as [string, string, number]),
    ...["edge", "focus"].map((fg) => [fg, bg, 3] as [string, string, number]),
  ]),
  ["on-main", "main", 4.5], ["on-main", "main-deep", 4.5], ["on-main", "third", 4.5],
  ["on-second", "second", 4.5], ["on-bad", "bad", 4.5], ["on-bad", "bad-deep", 4.5],
];
for (const [name, c] of Object.entries(cloths)) {
  test(`${name} meets WCAG AA`, () => {
    const low = PAIRS.map(([a, b, min]) => ({ pair: `${a} on ${b}`, got: +contrast(c[a], c[b]).toFixed(2), min })).filter((p) => p.got < p.min);
    assert.deepEqual(low, []);
  });
}
