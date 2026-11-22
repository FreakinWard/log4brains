#!/usr/bin/env node
// Headed screenshots for visual validation.
//
// Usage (always under a virtual display):
//   xvfb-run -a headed-shot --out <dir> <name>=<url> [<name>=<url> ...]
//
// Example for Storybook stories:
//   xvfb-run -a headed-shot --out "$PAPERCLIP_SCRATCH_DIR/shots" \
//     adr-status-chip=http://localhost:6006/iframe.html?id=components-adrstatuschip--accepted
//
// It launches Chromium with headless: false, so it refuses to run without a display.
// For every page it writes <name>.png and records console errors and failed requests in
// report.json. It exits 1 if any page logged an error, so a broken story can't pass silently.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Playwright is installed globally. ESM imports ignore NODE_PATH, but require() honors it.
const { chromium } = createRequire(import.meta.url)("playwright");

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
if (outIdx === -1 || !args[outIdx + 1]) {
  console.error("usage: headed-shot --out <dir> <name>=<url> ...");
  process.exit(2);
}
const out = args[outIdx + 1];
const targets = args
  .filter((_, i) => i !== outIdx && i !== outIdx + 1)
  .map((a) => {
    const eq = a.indexOf("=");
    return eq > 0 ? { name: a.slice(0, eq), url: a.slice(eq + 1) } : null;
  })
  .filter(Boolean);
if (!process.env.DISPLAY) {
  console.error(
    "No DISPLAY: run this under `xvfb-run -a`. Headless is not allowed."
  );
  process.exit(2);
}
if (targets.length === 0) {
  console.error("No <name>=<url> targets given.");
  process.exit(2);
}

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: false });
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1
});
const report = [];
let failed = false;
for (const { name, url } of targets) {
  const page = await context.newPage();
  const errors = [];
  page.on(
    "console",
    (m) => m.type() === "error" && errors.push(`console: ${m.text()}`)
  );
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) =>
    errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText ?? ""}`)
  );
  let status = null;
  try {
    const res = await page.goto(url, {
      waitUntil: "networkidle",
      timeout: 60000
    });
    status = res?.status() ?? null;
    await page.waitForTimeout(500);
    const file = join(out, `${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    report.push({ name, url, status, file, errors });
  } catch (e) {
    errors.push(`navigation: ${e.message}`);
    report.push({ name, url, status, file: null, errors });
  }
  if (errors.length > 0 || (status !== null && status >= 400)) failed = true;
  await page.close();
}
await browser.close();
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2));
for (const r of report)
  console.log(
    `${r.errors.length ? "FAIL" : "ok  "} ${r.name} ${r.status ?? "-"} ${r.file ?? ""}`
  );
process.exit(failed ? 1 : 0);
