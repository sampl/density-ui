import assert from "node:assert/strict";
import { test } from "vitest";
import { execFileSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { RuleTester } from "eslint";

import densityEslintPlugin from "density-ui/eslint/core";
import densityStylelintPlugin from "density-ui/stylelint";
import { densityThemes } from "density-ui/theme";
import { validateTheme } from "density-ui/theme/validate";
import { densityThemeVariableNames } from "density-ui/theme";

test("publishes lint plugins and theme metadata through supported exports", () => {
  assert.deepEqual(Object.keys(densityEslintPlugin.rules), [
    "no-rogue-inline-style-tokens",
    "no-ui-text-style-overrides",
  ]);
  assert.equal(typeof densityStylelintPlugin, "object");
  assert.ok(densityStylelintPlugin.ruleName);
  assert.deepEqual(
    densityThemes,
    [
      { id: "density-modern", name: "Density Modern" },
      { id: "density-acid", name: "Acid" },
      { id: "density-one-dark", name: "One Dark" },
      { id: "density-solarized", name: "Solarized" },
      { id: "density-gruvbox", name: "Gruvbox" },
      { id: "density-dracula", name: "Dracula" },
      { id: "density-catppuccin", name: "Catppuccin" },
      { id: "density-nord", name: "Nord" },
      { id: "density-redmond-95", name: "Redmond 95" },
    ].map((theme) => ({
      ...theme,
      colorModes:
        theme.id === "density-redmond-95" ? ["light"] : ["light", "dark"],
    })),
  );
  assert.ok(densityThemeVariableNames.length > 0);
  assert.ok(
    validateTheme(":root { --dn-misspelled: red; }").findings.some(
      ({ code }) => code === "unknown-variable",
    ),
  );
});

test("packed package provides lint plugins, theme stylesheets, and third-party notices", async () => {
  const packageDirectory = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../..",
  );
  const temporaryDirectory = await mkdtemp(
    path.join(os.tmpdir(), "density-core-pack-"),
  );

  try {
    const packResult = JSON.parse(
      execFileSync(
        "npm",
        [
          "pack",
          "--cache",
          path.join(temporaryDirectory, "npm-cache"),
          "--json",
          "--pack-destination",
          temporaryDirectory,
        ],
        {
          cwd: packageDirectory,
          encoding: "utf8",
        },
      ),
    );
    const archivePath = path.join(temporaryDirectory, packResult[0].filename);
    const consumerNodeModulesDirectory = path.join(
      temporaryDirectory,
      "node_modules",
    );

    execFileSync("tar", ["-xzf", archivePath], { cwd: temporaryDirectory });
    assert.deepEqual(
      await readFile(
        path.join(temporaryDirectory, "package", "THIRD_PARTY_NOTICES.md"),
      ),
      await readFile(path.join(packageDirectory, "THIRD_PARTY_NOTICES.md")),
    );
    await mkdir(consumerNodeModulesDirectory, { recursive: true });
    for (const dependency of [
      "stylelint",
      "postcss",
      "@asamuzakjp/css-color",
      "css-tree",
    ]) {
      const target = path.join(consumerNodeModulesDirectory, dependency);
      await mkdir(path.dirname(target), { recursive: true });
      await symlink(
        path.join(packageDirectory, "node_modules", dependency),
        target,
        "dir",
      );
    }
    await rename(
      path.join(temporaryDirectory, "package"),
      path.join(consumerNodeModulesDirectory, "density-ui"),
    );
    await writeFile(
      path.join(temporaryDirectory, "consumer.mjs"),
      [
        'import { access, readFile } from "node:fs/promises";',
        'import eslintPlugin from "density-ui/eslint/core";',
        'import stylelintPlugin from "density-ui/stylelint";',
        'import { densityThemes } from "density-ui/theme";',
        'import { validateTheme } from "density-ui/theme/validate";',
        'import { densityThemeVariableNames } from "density-ui/theme";',
        "if (!validateTheme(':root { --dn-misspelled: red; }').findings.length) throw new Error('Missing validation findings');",
        "if (!eslintPlugin.rules || !stylelintPlugin.ruleName) process.exit(1);",
        'const coreCss = await readFile(new URL(import.meta.resolve("density-ui/core.css")), "utf8");',
        'const themeCss = await readFile(new URL(import.meta.resolve("density-ui/themes.css")), "utf8");',
        'if (coreCss.includes("--dn-color-depth-1:")) throw new Error("Core bundles theme values");',
        "for (const { id } of densityThemes) {",
        "  await access(new URL(import.meta.resolve(`density-ui/themes/${id}.css`)));",
        '  if (!themeCss.includes(`[data-dn-theme=${id}]`) && !themeCss.includes(`[data-dn-theme="${id}"]`)) throw new Error(`Theme missing from themes.css: ${id}`);',
        "}",
      ].join("\n"),
    );

    execFileSync(process.execPath, ["consumer.mjs"], {
      cwd: temporaryDirectory,
      stdio: "pipe",
    });
  } finally {
    await rm(temporaryDirectory, { force: true, recursive: true });
  }
});

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    parserOptions: {
      ecmaFeatures: { jsx: true },
    },
    sourceType: "module",
  },
});

ruleTester.run(
  "density/no-rogue-inline-style-tokens",
  densityEslintPlugin.rules["no-rogue-inline-style-tokens"],
  {
    valid: [
      {
        code: 'const element = <div style={{ color: "var(--dn-color-text-primary)", fontSize: "var(--dn-size-font-md)" }} />;',
      },
      {
        code: "const element = <div style={{ color: colorValue, fontSize: fontSizeValue }} />;",
      },
    ],
    invalid: [
      {
        code: 'const element = <div style={{ color: "#ff0000" }} />;',
        errors: [{ message: /Unexpected literal color "#ff0000"/ }],
      },
      {
        code: 'const element = <div style={{ fontSize: "14px" }} />;',
        errors: [{ message: /Unexpected literal font size "14px"/ }],
      },
    ],
  },
);

ruleTester.run(
  "density/no-ui-text-style-overrides",
  densityEslintPlugin.rules["no-ui-text-style-overrides"],
  {
    valid: [
      {
        code: 'const styles = { table: { fontSize: "var(--dn-size-sm-font)" } };',
        options: [{ allowedStyleNames: ["table"] }],
      },
      {
        code: 'const styles = { editor: { fontSize: "var(--dn-size-sm-font)" } };',
        options: [{ allowedStyleNames: ["editor"] }],
      },
    ],
    invalid: [
      {
        code: 'const styles = { title: { fontSize: "var(--dn-size-lg-font)" } };',
        errors: [{ message: /Unexpected fontSize override in app UI text/ }],
      },
      {
        code: "const styles = { label: { fontWeight: 600 } };",
        errors: [{ message: /Unexpected fontWeight override in app UI text/ }],
      },
    ],
  },
);
