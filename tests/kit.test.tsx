import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { renderToStaticMarkup as html } from "react-dom/server";
import { Button } from "../registry/taan/button";
import { Progress, Tag } from "../registry/taan/display";
import { TextField } from "../registry/taan/field";
import { Icon, iconNames } from "../registry/taan/icon";
import { Weave, weave } from "../registry/taan/weave";

test("a word always weaves the same cloth, whatever its case or outer spaces", () => {
  assert.deepEqual(weave("Maya Gurung"), weave("  maya gurung "));
});
test("names weave different cloths and any text works", () => {
  const names = ["Maya", "Tom", "Sabina", "Jonas", "Asha", "Bikash", "Chloe", "Dev", "माया", "😀", "李雷", "Olu"];
  assert.equal(new Set(names.map((n) => JSON.stringify(weave(n)))).size, names.length);
  assert.ok(weave("").rows.length);
  const cells = names.map((n) => weave(n).rows.flat());
  cells.forEach((a, i) => cells.slice(i + 1).forEach((b, j) => {
    const share = a.filter((t, k) => t !== b[k]).length / a.length;
    assert.ok(share > 0.3, `${names[i]} and ${names[i + 1 + j]} look alike (${share})`);
  }));
});
test("cloth mirrors both ways, so repeats join", () => {
  const { rows } = weave("mirror");
  for (const row of rows) assert.deepEqual(row, [...row].reverse());
  assert.deepEqual(rows, [...rows].reverse());
});
test("separate renders of different words don't share a pattern id", () => {
  const id = (word: string) => html(<Weave word={word} />).match(/pattern id="([^"]+)"/)![1];
  assert.notEqual(id("maya"), id("tom"));
});
test("every icon is an 11 by 11 chart", () => {
  const source = readFileSync(new URL("../registry/taan/icon.tsx", import.meta.url), "utf8");
  const charts = [...source.matchAll(/^  \w+: "([.#|]+)"/gm)].map((m) => m[1].split("|"));
  assert.equal(charts.length, iconNames.length);
  for (const c of charts) { assert.equal(c.length, 11); for (const row of c) assert.equal(row.length, 11); }
  assert.match(html(<Icon name="tick" />), /aria-hidden="true"/);
});
test("a field joins its label, hint and error to the input", () => {
  const out = html(<TextField id="a" label="Name" hint="Full name" error="Enter a name" />);
  assert.match(out, /for="a"/);
  assert.match(out, /aria-describedby="a-hint a-error"/);
  assert.match(out, /aria-invalid="true"/);
});
test("a busy button stays focusable and says so", () => {
  const out = html(<Button busy="Saving…">Save</Button>);
  assert.match(out, /aria-disabled="true"/);
  assert.doesNotMatch(out, / disabled/);
  assert.match(out, /role="status">Saving…/);
});
test("progress keeps its value inside its range", () => {
  assert.match(html(<Progress label="x" value={9} max={5} />), /aria-valuenow="5"/);
  assert.match(html(<Progress label="x" value={1} max={0} />), /aria-valuetext="0%"/);
});
test("a status tag has a glyph and words", () => {
  assert.match(html(<Tag status="bad">Overdue</Tag>), /<svg.*Overdue/);
});
test("the registry names real files and items", () => {
  const { items } = JSON.parse(readFileSync(new URL("../registry.json", import.meta.url), "utf8"));
  const names = new Set(items.map((i: { name: string }) => i.name));
  for (const item of items) {
    for (const f of item.files ?? []) {
      const url = new URL(`../${f.path}`, import.meta.url);
      assert.ok(existsSync(url), f.path);
      for (const [, dep] of readFileSync(url, "utf8").matchAll(/from "\.\/(\w+)"/g)) {
        assert.ok(item.registryDependencies.some((d: string) => d.endsWith(`/${dep}`)), `${item.name} needs ${dep}`);
      }
    }
    for (const d of item.registryDependencies ?? []) assert.ok(names.has(d.split("/").pop()), d);
  }
});
