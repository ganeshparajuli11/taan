// Opens the built website in Chromium: axe on every page, cloth and mode, keyboard use, reduced motion and phone width.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { basename, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const axe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  const path = join(dist, req.url === "/" ? "index.html" : basename(req.url));
  if (!existsSync(path)) return res.writeHead(204).end();
  res.writeHead(200, { "content-type": TYPES[extname(path)] }).end(readFileSync(path));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const url = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const problems = [];
async function audit(page, where) {
  await page.evaluate(axe);
  const found = await page.evaluate(async () => (await window.axe.run()).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`));
  problems.push(...found.map((f) => `${where}: ${f}`));
}
const FILES = ["index.html", "components.html", "guide.html"];
const views = FILES.flatMap((file) => [1280, 700, 360].map((width) => [file, width]));
await Promise.all(views.map(async ([file, width]) => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  page.on("pageerror", (e) => problems.push(`${file}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && problems.push(`${file}: ${m.text()}`));
  await page.goto(url + file);
  const over = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest(".t-table-wrap, pre, .hero, .t-tabs, .docs > nav, svg")).map((e) => e.className || e.tagName));
  if (over.length) problems.push(`${file} wider than ${width}: ${over.slice(0, 5)}`);
  for (const cloth of width === 1280 ? ["Makhamali", "Dhara", "Sal"] : ["Makhamali"]) for (const dark of [false, true]) {
    await page.locator("header").getByLabel(cloth).check();
    await page.getByLabel("Dark", { exact: true }).and(page.getByRole("switch")).setChecked(dark);
    await audit(page, `${file} ${width} ${cloth} ${dark ? "dark" : "light"}`);
  }
  const moving = await page.evaluate(() => document.getAnimations().length);
  if (moving) problems.push(`${file}: ${moving} animations run with reduced motion`);
  await page.close();
}));
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.setDefaultTimeout(5000);
await page.goto(url + "components.html");
const light = page.locator("#tabs").getByRole("group", { name: "Light" });
await light.getByRole("tab", { name: "Room" }).focus();
await page.keyboard.press("ArrowRight");
assert.equal(await light.getByRole("tab", { name: "Meals" }).getAttribute("aria-selected"), "true");
await page.keyboard.press("End");
assert.ok(await light.getByText("No reviews yet").isVisible());

await page.locator("#dialog").getByRole("group", { name: "Dark" }).getByRole("button", { name: "Delete room" }).click();
assert.equal(await page.evaluate(() => document.activeElement.textContent), "Keep it");
await page.keyboard.press("Enter");
await page.getByRole("dialog").waitFor({ state: "hidden" });

// The chosen cloth and mode carry over to the next page.
await page.locator("header").getByLabel("Sal").check();
await page.goto(url + "index.html");
assert.equal(await page.evaluate(() => document.documentElement.dataset.cloth), "sal");
assert.ok(await page.locator("header").getByLabel("Sal").isChecked());
await page.getByRole("button", { name: "Pause the cloth" }).click();
await page.getByRole("button", { name: "Move the cloth" }).waitFor();

const opener = page.getByRole("button", { name: "Add booking" });
await opener.focus();
await page.keyboard.press("Enter");
const dialog = page.getByRole("dialog", { name: "Add booking" });
await dialog.waitFor();
assert.equal(await page.evaluate(() => document.activeElement.name), "guest");
await audit(page, "dialog");
await dialog.getByRole("button", { name: "Save booking" }).click();
assert.ok(await dialog.getByText("Enter the guest's name").isVisible());
assert.equal(await page.evaluate(() => document.activeElement.name), "guest");
await page.keyboard.press("Escape");
await dialog.waitFor({ state: "hidden" });
// The close event reaches React a moment after the dialog hides, so wait for the form to go before opening it again.
await page.locator("[name=guest]").waitFor({ state: "detached" });
assert.equal(await page.evaluate(() => document.activeElement.textContent), "Add booking");
await page.keyboard.press("Enter");
assert.equal(await page.evaluate(() => document.activeElement.name), "guest");
await page.keyboard.type("Asha Tamang");
await page.keyboard.press("Enter");
await page.getByText("Asha Tamang is booked in").waitFor();
assert.equal(await page.getByRole("row").count(), 6);
await browser.close();
server.close();
assert.deepEqual(problems, []);
console.log("Browser checks passed");
