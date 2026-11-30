// render.mjs — renders render.html to entry.png with headless Chromium.
// Usage: node render.mjs [html-path] [png-path]
// Defaults: ../news-image-20261129-work/render.html and ./entry.png
// Deterministic: fixed viewport, no animations, fonts loaded from disk,
// network idle wait, deviceScaleFactor 1.
import { createRequire } from "module";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const require = createRequire("/home/hatch/workspace/makefun/tools/node_modules/loader.js");
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const htmlArg = process.argv[2] || path.join(here, "..", "news-image-20261129-work", "render.html");
const pngArg = process.argv[3] || path.join(here, "entry.png");
const htmlPath = path.resolve(htmlArg);
const pngPath = path.resolve(pngArg);

if (!fs.existsSync(htmlPath)) {
  console.error("HTML not found:", htmlPath);
  process.exit(1);
}

const browser = await chromium.launch({ args: ["--no-sandbox", "--force-device-scale-factor=1"] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto("file://" + htmlPath, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(150);
await page.screenshot({ path: pngPath });
await browser.close();
console.log("wrote", pngPath, fs.statSync(pngPath).size, "bytes");
