// Renders cv/cv.html to public/cv.pdf. Run from the repo root: node cv/render.mjs
// A variant: node cv/render.mjs cv/variants/platform.html cv/out/cv-platform.pdf
// (cv/out/ is git-ignored, so variant PDFs never reach the public site).
// Needs Playwright, installed locally or globally (NODE_PATH="$(npm root -g)").
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
const [source, out] = process.argv.slice(2);
await page.goto(pathToFileURL(source ? path.resolve(source) : path.join(dir, "cv.html")).href);
await page.pdf({
  path: out ? path.resolve(out) : path.join(dir, "..", "public", "cv.pdf"),
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
});
await browser.close();
