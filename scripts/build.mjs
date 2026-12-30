// Builds the website into dist/. Every page is rendered to HTML first, so it reads without JavaScript.
import { build } from "esbuild";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
const shared = { bundle: true, jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning" };
await build({ ...shared, entryPoints: { app: "site/client.tsx", style: "site/style.css" }, outdir: "dist", minify: true, loader: { ".woff2": "file" }, assetNames: "[name]" });
const server = "node_modules/.cache/taan/server.mjs";
await build({ ...shared, entryPoints: ["site/server.tsx"], outfile: server, platform: "node", format: "esm", packages: "external" });
const { html, icon } = await import(pathToFileURL(server).href);
for (const [file, page] of html) writeFileSync(`dist/${file}`, page);
writeFileSync("dist/icon.svg", icon);
if (existsSync("site/share.png")) cpSync("site/share.png", "dist/share.png");
