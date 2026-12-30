// Installs the built package in an empty project, then renders and type-checks it there.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
const run = (cwd, ...cmd) => execFileSync(cmd[0], cmd.slice(1), { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
const dir = mkdtempSync(join(tmpdir(), "taan-"));
const [{ filename }] = JSON.parse(run("pkg", "npm", "pack", "--json", "--silent", "--pack-destination", dir));
writeFileSync(join(dir, "package.json"), '{"name":"try","version":"1.0.0","type":"module"}');
run(dir, "npm", "install", "--silent", "--no-audit", "--no-fund", `./${filename}`, "react@19", "react-dom@19", "@types/react@19", "@types/react-dom@19");
writeFileSync(join(dir, "try.mjs"), `import { createElement as h } from "react"; import { renderToString } from "react-dom/server"; import * as taan from "@ganeshparajuli11/taan";
const out = renderToString(h(taan.Sheet, null, h(taan.Button, { look: "main" }, "Save"), h(taan.TextField, { label: "Name" }), h(taan.Avatar, { name: "Maya" })));
if (!out.includes("Save") || !out.includes("t-avatar")) throw new Error("did not render");`);
writeFileSync(join(dir, "try.tsx"), `import { Button, Table, weave } from "@ganeshparajuli11/taan";
export const a = <Button look="main" busy="Saving…">Save</Button>;
export const b = <Table caption="x" rows={[{ n: 1 }]} rowKey={(r) => String(r.n)} columns={[{ key: "n", label: "N", cell: (r) => r.n }]} />;
// @ts-expect-error there is no such look
export const c = <Button look="purple" />;
weave("x").rows.length;`);
run(dir, "node", "try.mjs");
for (const mode of ["bundler", "nodenext"]) run(dir, resolve("node_modules/.bin/tsc"), "--noEmit", "--strict", "--jsx", "react-jsx", "--target", "es2022", "--module", mode === "bundler" ? "esnext" : "nodenext", "--moduleResolution", mode, "try.tsx");
console.log("Package checks passed");
