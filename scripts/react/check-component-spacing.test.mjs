import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "vitest";
import { inspectComponentSpacing } from "./check-component-spacing.mjs";

test("finds each production CSS and TypeScript gap reference with its location", async () => {
  const packageDirectory = await mkdtemp(join(tmpdir(), "density-spacing-"));
  const files = {
    "src/react/components/Example/Example.css": `/* var(--dn-size-current-gap) */\n.example { gap: var(--dn-size-current-gap); margin: var(--dn-size-current-gap); }`,
    "src/react/shared/spacing.ts": `// var(--dn-size-current-gap)\nexport const style = { gap: "var(--dn-size-current-gap)" };`,
    "src/react/charts/Chart.tsx": `export const chart = <div style={{ gap: \`var(--dn-size-current-gap)\` }} />;`,
    "src/react/components/Example/Example.test.tsx": `const example = "var(--dn-size-current-gap)";`,
    "src/react/components/Example/Example.spec.ts": `const example = "var(--dn-size-current-gap)";`,
    "src/react/components/Example/README.md": `var(--dn-size-current-gap)`,
    "src/react/components/Example/generated/spacing.ts": `export const gap = "var(--dn-size-current-gap)";`,
    "src/react/components/Example/test/fixture.ts": `export const gap = "var(--dn-size-current-gap)";`,
    "src/core/styles/internal.css": `:root { --dn-size-current-gap: 6px; gap: var(--dn-size-current-gap); }`,
    "src/react/components/Other/Other.css": `.other { height: var(--dn-size-current-height); gap: var(--dn-padding-3); --dn-size-current-gap: 6px; }`,
    "src/react/components/Other/Quoted.css": `.other { content: "var(--dn-size-current-gap)"; gap: 6px /* var(--dn-size-current-gap) */; margin: var(--dn-size-current-gap-extra); }`,
  };
  try {
    for (const [file, source] of Object.entries(files)) {
      const path = join(packageDirectory, file);
      await mkdir(join(path, ".."), { recursive: true });
      await writeFile(path, source);
    }
    const warnings = await inspectComponentSpacing({ packageDirectory });
    assert.equal(warnings.length, 4);
    assert.equal(new Set(warnings.map(({ file }) => file)).size, 3);
    const css = warnings.filter(({ file }) => file.endsWith(".css"));
    assert.deepEqual(
      css.map(({ line, column }) => [line, column]),
      [
        [2, 17],
        [2, 53],
      ],
    );
    assert(
      warnings.every(
        ({ severity, message }) =>
          severity === "warning" && message.includes("--dn-padding-"),
      ),
    );
    assert(
      warnings.some(
        ({ file, line }) => file.endsWith("spacing.ts") && line === 2,
      ),
    );
  } finally {
    await rm(packageDirectory, { recursive: true, force: true });
  }
});

test("reports existing component spacing as warnings without failing the check", () => {
  const result = spawnSync(
    process.execPath,
    [fileURLToPath(new URL("./check-component-spacing.mjs", import.meta.url))],
    { encoding: "utf8" },
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(
    result.stdout,
    /current-gap references in \d+ files \(warnings only\)/,
  );
  assert.match(result.stderr, /src\/react\/components\/.*:\d+:\d+ warning /);
});

test("rejects unreadable source roots and malformed CSS or TypeScript", async () => {
  const packageDirectory = await mkdtemp(
    join(tmpdir(), "density-spacing-errors-"),
  );
  try {
    await assert.rejects(
      inspectComponentSpacing({ packageDirectory }),
      /ENOENT/,
    );
    for (const root of ["components", "shared", "charts"]) {
      await mkdir(join(packageDirectory, "src/react", root), {
        recursive: true,
      });
    }
    const cssFile = join(packageDirectory, "src/react/components/Broken.css");
    await writeFile(cssFile, ".broken {");
    await assert.rejects(
      inspectComponentSpacing({ packageDirectory }),
      /Unclosed block/,
    );
    await rm(cssFile);
    await writeFile(
      join(packageDirectory, "src/react/shared/Broken.tsx"),
      "export const value = <div",
    );
    await assert.rejects(
      inspectComponentSpacing({ packageDirectory }),
      /expected/,
    );
  } finally {
    await rm(packageDirectory, { recursive: true, force: true });
  }
});
