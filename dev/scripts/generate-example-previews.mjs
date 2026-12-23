import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer } from "vite";
import { chromium } from "playwright";

const repository = fileURLToPath(new URL("../../", import.meta.url));
export const screenshotSize = { width: 1200, height: 675 };

export function selectExamples(catalog, ids) {
  const uniqueIds = [...new Set(ids.filter((id) => id !== "--"))];
  if (!uniqueIds.length) return catalog;
  return uniqueIds.map((id) => {
    const example = catalog.find((candidate) => candidate.id === id);
    if (!example) throw new Error(`Unknown example: ${id}`);
    return example;
  });
}

export function screenshotPath(example) {
  return path.join(
    repository,
    example.secret
      ? "previews/examples/screenshots"
      : "www/public/example-previews",
    `${example.id}.png`,
  );
}

export async function verifyExamplePreviews(examples, read = readFile) {
  for (const example of examples) {
    const output = screenshotPath(example);
    const bytes = await read(output);
    if (
      bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" ||
      bytes.readUInt32BE(16) !== screenshotSize.width ||
      bytes.readUInt32BE(20) !== screenshotSize.height
    )
      throw new Error(`${output}: expected a 1200×675 PNG.`);
  }
}

export async function generateExamplePreviews(ids) {
  // A separate development server keeps existing preview sessions undisturbed.
  const server = await createServer({
    root: path.join(repository, "previews/examples"),
    server: { host: "127.0.0.1", port: 5184, strictPort: true, open: false },
  });
  let browser;
  try {
    await server.listen();
    browser = await chromium.launch({ headless: true });
    const catalogPage = await browser.newPage();
    await catalogPage.goto("http://127.0.0.1:5184/capture.html");
    const catalogNode = catalogPage.locator("#example-capture-catalog");
    await catalogNode.waitFor({ state: "attached" });
    const catalog = JSON.parse(await catalogNode.textContent());
    await catalogPage.close();
    const checkOnly = ids.includes("--check");
    const examples = selectExamples(
      catalog,
      ids.filter((id) => id !== "--check"),
    );
    if (checkOnly) {
      await verifyExamplePreviews(examples);
      console.log(`Checked ${examples.length} example screenshots.`);
      return;
    }
    for (const example of examples) {
      const context = await browser.newContext({
        viewport: screenshotSize,
        deviceScaleFactor: 1,
        colorScheme: "dark",
        reducedMotion: "reduce",
        timezoneId: "UTC",
      });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.clock.setFixedTime(new Date("2026-12-03T15:00:00Z"));
        await page.goto(
          `http://127.0.0.1:5184/capture.html?example=${encodeURIComponent(example.id)}`,
        );
        const frame = page.locator(`[data-example-capture="${example.id}"]`);
        await frame.waitFor();
        await frame.locator(".example-app-root").waitFor();
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map(async (image) => {
              await image.decode();
            }),
          );
        });
        // ResizeObserver charts and their entrance motion settle after assets load.
        await page.waitForTimeout(1000);
        const bounds = await frame.boundingBox();
        if (
          !bounds ||
          bounds.x !== 0 ||
          bounds.y !== 0 ||
          bounds.width !== screenshotSize.width ||
          bounds.height !== screenshotSize.height
        )
          throw new Error(
            `${example.id}: screenshot frame must fill 1200×675 from the page origin.`,
          );
        if (errors.length)
          throw new Error(`${example.id}: ${errors.join("; ")}`);
        const output = screenshotPath(example);
        await mkdir(path.dirname(output), { recursive: true });
        await frame.screenshot({ path: output, animations: "disabled" });
        console.log(path.relative(repository, output));
      } finally {
        await context.close();
      }
    }
    await verifyExamplePreviews(examples);
  } finally {
    await browser?.close();
    await server.close();
  }
}

if (
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url
) {
  generateExamplePreviews(process.argv.slice(2)).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
