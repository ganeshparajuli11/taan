import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { Avatar } from "../registry/taan/weave";
import { pages } from "./pages";

const URL_BASE = "https://ganeshparajuli11.github.io/taan/";
const START = `{let c="makhamali",t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";try{c=localStorage.getItem("taan-cloth")||c;t=localStorage.getItem("taan-theme")||t}catch{}document.documentElement.dataset.cloth=c;document.documentElement.dataset.theme=t}`;

export const html = Object.entries(pages).map(([file, { title, description, view }]) => [file, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${URL_BASE}${file === "index.html" ? "" : file}">
<meta property="og:image" content="${URL_BASE}share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<script>${START}</script>
<link rel="stylesheet" href="style.css">
</head>
<body class="t-root" data-page="${file}">
<div id="root">${renderToString(view)}</div>
<script src="app.js" defer></script>
</body>
</html>
`]);

export const icon = renderToStaticMarkup(<Avatar name="taan" size={64} />)
  .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
  .replaceAll("var(--t-main)", "#a3124f").replaceAll("var(--t-second)", "#f0a202").replaceAll("var(--t-third)", "#0e5e52").replaceAll("var(--t-ink)", "#21131d");
