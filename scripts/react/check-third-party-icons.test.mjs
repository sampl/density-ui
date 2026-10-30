import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { test } from "vitest";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const scriptPath = fileURLToPath(
  new URL("./check-third-party-icons.mjs", import.meta.url),
);

test("passes with current density-react source", () => {
  const result = runCheck();

  assert.equal(result.status, 0, result.stderr);
  assert.match(
    result.stdout,
    /Verified density-react does not import or depend on third-party icon libraries/,
  );
});

test("fails on forbidden icon import in source", () => {
  const root = mkdtempSync(join(tmpdir(), "density-react-icon-check-"));
  const sourceRoot = join(root, "src/react");
  const packagePath = join(root, "package.json");
  try {
    writeFixtureProject({
      packagePath,
      sourceRoot,
      fileContent: 'import { Home } from "react-icons/hi";\n',
      dependency: {},
    });

    const result = runCheck(root);
    assert.equal(result.status, 1, result.stdout);
    assert.match(result.stderr, /source: src/);
    assert.match(result.stderr, /react-icons/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("fails on forbidden icon dependency in package manifest", () => {
  const root = mkdtempSync(join(tmpdir(), "density-react-icon-check-dep-"));
  const sourceRoot = join(root, "src/react");
  const packagePath = join(root, "package.json");
  try {
    writeFixtureProject({
      packagePath,
      sourceRoot,
      fileContent: "export const noop = 1;\n",
      dependency: {
        "@mdi/react": "^1.0.0",
      },
    });

    const result = runCheck(root);
    assert.equal(result.status, 1, result.stdout);
    assert.match(result.stderr, /dependency: dependencies: @mdi\/react/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

function runCheck(root) {
  return spawnSync(
    process.execPath,
    root ? [scriptPath, "--root", root] : [scriptPath],
    {
      encoding: "utf8",
    },
  );
}

function writeFixtureProject({
  packagePath,
  sourceRoot,
  fileContent,
  dependency,
}) {
  const packageJson = JSON.stringify(
    {
      name: "density-react-icon-fixture",
      version: "0.0.0",
      dependencies: dependency,
    },
    null,
    2,
  );

  mkdirSync(sourceRoot, { recursive: true });
  writeFileSync(packagePath, packageJson);
  writeFileSync(join(sourceRoot, "fixture.tsx"), fileContent);
}
