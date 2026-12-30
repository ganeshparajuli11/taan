import { build } from "esbuild";
import { cpSync, mkdirSync, rmSync } from "node:fs";
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
await build({ entryPoints: { app: "site/main.tsx", style: "site/style.css" }, outdir: "dist", bundle: true, minify: true, jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' }, loader: { ".woff2": "file" }, assetNames: "[name]", logLevel: "info" });
cpSync("site/index.html", "dist/index.html");
