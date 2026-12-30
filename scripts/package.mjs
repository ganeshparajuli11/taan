// Builds the npm package into pkg/: one plain JavaScript file and one type file per part, plus the styles and rules.
import { transform } from "esbuild";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const { version, description, license } = JSON.parse(readFileSync("package.json", "utf8"));
rmSync("pkg", { recursive: true, force: true });
mkdirSync("pkg/dist", { recursive: true });
const parts = readdirSync("registry/taan").filter((f) => f.endsWith(".tsx")).map((f) => f.slice(0, -4));
const extensions = (code) => code.replace(/(from\s*|import\()"\.\/(\w+)"/g, '$1"./$2.js"');

for (const part of parts) {
  const { code } = await transform(readFileSync(`registry/taan/${part}.tsx`, "utf8"), { loader: "tsx", jsx: "automatic", format: "esm", target: "es2022" });
  writeFileSync(`pkg/dist/${part}.js`, extensions(code));
}
execFileSync("npx", ["tsc", "-p", "scripts/tsconfig.package.json"], { stdio: "inherit" });
for (const part of parts) writeFileSync(`pkg/dist/${part}.d.ts`, extensions(readFileSync(`pkg/dist/${part}.d.ts`, "utf8")));

const index = parts.map((p) => `export * from "./${p}.js";\n`).join("");
writeFileSync("pkg/dist/index.js", index);
writeFileSync("pkg/dist/index.d.ts", index);
for (const css of ["taan.css", "bridge.css"]) cpSync(`registry/taan/${css}`, `pkg/${css}`);
cpSync("registry/rules/TAAN.md", "pkg/TAAN.md");
cpSync("README.md", "pkg/README.md");
cpSync("LICENSE", "pkg/LICENSE");
writeFileSync("pkg/package.json", JSON.stringify({
  name: "@ganeshparajuli11/taan", version, description, license, type: "module",
  repository: { type: "git", url: "git+https://github.com/ganeshparajuli11/taan.git" },
  homepage: "https://ganeshparajuli11.github.io/taan/",
  sideEffects: ["*.css"], files: ["dist", "*.css", "TAAN.md"], types: "./dist/index.d.ts",
  exports: { ".": { types: "./dist/index.d.ts", default: "./dist/index.js" }, "./taan.css": "./taan.css", "./bridge.css": "./bridge.css", "./TAAN.md": "./TAAN.md", "./package.json": "./package.json" },
  dependencies: { "@fontsource-variable/anek-latin": "^6.0.1" }, peerDependencies: { react: "^19.0.0" },
  publishConfig: { registry: "https://npm.pkg.github.com" },
}, null, 2) + "\n");
