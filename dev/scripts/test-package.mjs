import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { inspectArchive, packLocal } from "./pack-local.mjs";
import { checkBrowser } from "./package-browser.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const manifest = JSON.parse(
  await readFile(path.join(root, "package.json"), "utf8"),
);
const archive = path.join(
  root,
  "artifacts/packages",
  `density-ui-${manifest.version}.tgz`,
);
try {
  await readFile(archive);
} catch {
  await packLocal();
}
await inspectArchive(archive);
const temporary = await mkdtemp(path.join(os.tmpdir(), "density-consumers-"));
function run(command, args, cwd) {
  console.log(`${path.basename(cwd)}: ${command} ${args.join(" ")}`);
  const result = spawnSync(
    "env",
    ["-u", "NODE_PATH", "CI=true", command, ...args],
    {
      cwd,
      encoding: "utf8",
      timeout: 180000,
    },
  );
  if (result.status !== 0)
    throw new Error(
      `${command} ${args.join(" ")}\n${result.stdout}\n${result.stderr}`,
    );
  return result.stdout;
}
async function write(directory, file, content) {
  await mkdir(path.dirname(path.join(directory, file)), { recursive: true });
  await writeFile(
    path.join(directory, file),
    typeof content === "string" || Buffer.isBuffer(content)
      ? content
      : JSON.stringify(content, null, 2),
  );
}
const report = {
  archive: path.basename(archive),
  sha256: createHash("sha256")
    .update(await readFile(archive))
    .digest("hex"),
  checks: [],
  consumers: [],
};
try {
  for (const react of [null, "18.2.0", "19.3.0"]) {
    const directory = path.join(temporary, react ? `react-${react}` : "core");
    await mkdir(directory, { recursive: true });
    await write(
      directory,
      "vendor/" + path.basename(archive),
      await readFile(archive),
    );
    // All installs resolve the exact archive and ordinary registry dependencies, without checkout links.
    const dependencies = {
      "density-ui": `file:./vendor/${path.basename(archive)}`,
      ...(react ? { react, "react-dom": react } : {}),
    };
    await write(directory, "package.json", {
      private: true,
      type: "module",
      packageManager: manifest.packageManager,
      dependencies,
      devDependencies: {
        typescript: manifest.devDependencies.typescript,
        vite: manifest.devDependencies.vite,
        ...(react
          ? {
              "@types/react": react.startsWith("18") ? "^18.2.0" : "^19.0.0",
              "@types/react-dom": react.startsWith("18")
                ? "^18.2.0"
                : "^19.0.0",
            }
          : {}),
      },
    });
    run("pnpm", ["install", "--ignore-workspace"], directory);
    await write(directory, "tsconfig.json", {
      compilerOptions: {
        strict: true,
        skipLibCheck: false,
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "Bundler",
        jsx: "react-jsx",
        lib: ["ES2022", "DOM", "DOM.Iterable"],
        noEmit: true,
      },
      include: ["*.ts", "*.tsx"],
    });
    await write(
      directory,
      "index.html",
      '<html><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>',
    );
    await write(
      directory,
      "main.tsx",
      react
        ? `import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Button, Dialog, Input, View, BarChart } from "density-ui/react";
function App() {
 const [text, setText] = useState(""); const [open, setOpen] = useState(false); const [count, setCount] = useState(0);
 return <View><Button onClick={() => setCount(count + 1)}>Count {count}</Button><Input aria-label="Name" value={text} onValueChange={setText}/><p data-testid="value">{text}</p><View size="xs"><Button>Nested size</Button></View><Dialog trigger={<Button>Open dialog</Button>} open={open} onOpenChange={setOpen} title="Package dialog"><Input aria-label="Dialog field" value={text} onValueChange={setText}/></Dialog><div style={{width:500,height:300}}><BarChart aria-label="Test chart" data={[{label:"A",value:3},{label:"B",value:5}]} /></div></View>;
}
createRoot(document.getElementById("root")!).render(<App/>);
`
        : `import "density-ui/core.css";
import "density-ui/themes.css"; import { densitySizes } from "density-ui/core"; document.getElementById("root")!.textContent = densitySizes.join(",");`,
    );
    run("pnpm", ["exec", "tsc"], directory);
    run("pnpm", ["exec", "vite", "build"], directory);
    // A dedicated small import records tree-shaking boundaries with the actual installed package.
    await write(
      directory,
      "small.tsx",
      react
        ? 'export { Button } from "density-ui/react";'
        : 'export { densitySizes } from "density-ui/core";',
    );
    await write(
      directory,
      "vite.config.mjs",
      String.raw`import { defineConfig } from "vite";
export default defineConfig({
 plugins: [{ name: "measure-modules", generateBundle(_options, bundle) {
  const modules = Object.values(bundle).filter(item => item.type === "chunk").flatMap(chunk => Object.entries(chunk.modules).filter(([,module]) => module.renderedLength > 0).map(([id]) => id.replaceAll("\\", "/").split("/node_modules/").at(-1)));
  this.emitFile({type:"asset",fileName:"modules.json",source:JSON.stringify(modules)});
 } }],
 build: { outDir: "small-dist", lib: { entry: "small.tsx", formats: ["es"], fileName: "small" }, rollupOptions: { output: { inlineDynamicImports: true } } }
});`,
    );
    run("pnpm", ["exec", "vite", "build"], directory);
    const small = await readFile(
      path.join(directory, "small-dist/small.js"),
      "utf8",
    );
    const modules = JSON.parse(
      await readFile(path.join(directory, "small-dist/modules.json"), "utf8"),
    );
    assert(
      !modules.some((module) =>
        /density-ui\/dist\/react\/(charts|component-api)\/|^(d3(?:-[^/]+)?|motion|motion-dom|framer-motion)\//.test(
          module,
        ),
      ),
      "Small import bundles unrelated modules",
    );
    if (!react)
      assert(
        !modules.some((module) =>
          /^(react|react-dom|@base-ui|motion)\//.test(module),
        ),
        "Core bundle includes React dependencies",
      );
    assert(
      !/componentApiMetadata|CartesianChart|BarChart|framer-motion|motion-dom|d3-array/.test(
        small,
      ),
      "Small import retains unrelated modules",
    );
    if (!react)
      assert(
        !/react|base-ui|motion|document\.|window\./.test(small),
        "Core imports browser or React implementation",
      );
    await write(
      directory,
      "node.ts",
      'import { densitySizes } from "density-ui/core"; import { getComponentApi } from "density-ui/react/component-api"; import { densityThemes } from "density-ui/theme"; import { densityThemeVariableNames } from "density-ui/theme"; import { validateTheme } from "density-ui/theme/validate"; console.log(densitySizes, getComponentApi("Button"), densityThemes, densityThemeVariableNames, validateTheme);',
    );
    run(
      "pnpm",
      [
        "exec",
        "tsc",
        "--strict",
        "--noEmit",
        "--module",
        "NodeNext",
        "--moduleResolution",
        "NodeNext",
        "--target",
        "ES2022",
        "node.ts",
      ],
      directory,
    );
    run(
      "node",
      [
        "--input-type=module",
        "-e",
        'await import("density-ui/core"); await import("density-ui/react/component-api"); await import("density-ui/theme"); await import("density-ui/theme/validate"); await import("density-ui/eslint/core"); await import("density-ui/eslint/react");',
      ],
      directory,
    );
    run(
      "pnpm",
      ["install", "--frozen-lockfile", "--ignore-workspace"],
      directory,
    );
    if (!react) {
      run(
        "pnpm",
        [
          "add",
          "-D",
          "eslint@^9.0.0",
          "stylelint@^16.0.0",
          "@types/node@^22.0.0",
          "--ignore-workspace",
        ],
        directory,
      );
      await write(
        directory,
        "tooling.mjs",
        `import { ESLint } from "eslint";
import stylelint from "stylelint";
import core from "density-ui/eslint/core";
import react from "density-ui/eslint/react";
import rule from "density-ui/stylelint";
const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [{plugins: {density:core, "density-react":react}, rules:{"density/no-rogue-inline-style-tokens":"error"}}] });
await eslint.lintText("const value = 1;");
const result = await stylelint.lint({code:"a { color: red; }",config:{plugins:[rule],rules:{"density/no-rogue-tokens":true}}});
if (!result.errored) throw new Error("Expected token lint failure");
`,
      );
      run("node", ["tooling.mjs"], directory);
      await write(
        directory,
        "tooling.ts",
        'import core from "density-ui/eslint/core"; import react from "density-ui/eslint/react"; import rule from "density-ui/stylelint"; console.log(core, react, rule);',
      );
      run(
        "pnpm",
        [
          "exec",
          "tsc",
          "--strict",
          "--noEmit",
          "--module",
          "NodeNext",
          "--moduleResolution",
          "NodeNext",
          "--target",
          "ES2022",
          "tooling.ts",
        ],
        directory,
      );
      report.checks.push(
        "Optional lint tooling executes and resolves NodeNext declarations with installed peers",
      );
    }
    report.consumers.push({
      react,
      smallJsBytes: Buffer.byteLength(small),
      renderedModules: modules,
      coreCssBytes: (
        await stat(
          path.join(directory, "node_modules/density-ui/dist/core.css"),
        )
      ).size,
      reactCssBytes: (
        await stat(
          path.join(directory, "node_modules/density-ui/dist/react.css"),
        )
      ).size,
      installedGraph: JSON.parse(
        run("pnpm", ["list", "--depth", "2", "--json"], directory),
      ),
    });
    if (react) {
      await rm(path.join(directory, "vite.config.mjs"));
      const browser = await checkBrowser(
        directory,
        path.join(root, "artifacts/packages", `react-${react}.png`),
      );
      report.consumers.at(-1).browser = browser;
      report.browserFixture = directory;
    }
    report.checks.push(
      `${react ? `React ${react}` : "Core without a direct React dependency"}: clean registry install, strict bundler and NodeNext declarations, production build, tree shaking, Node imports, frozen lockfile`,
    );
  }
  // Exercise update and rollback with a second immutable archive in a throwaway package copy.
  const rollback = path.join(temporary, "core");
  const snapshotManifest = await readFile(path.join(rollback, "package.json"));
  const snapshotLock = await readFile(path.join(rollback, "pnpm-lock.yaml"));
  const alternate = path.join(temporary, "alternate");
  await mkdir(alternate);
  run("tar", ["-xzf", archive, "-C", alternate], root);
  const alternateRoot = path.join(alternate, "package");
  const alternateManifest = JSON.parse(
    await readFile(path.join(alternateRoot, "package.json"), "utf8"),
  );
  alternateManifest.version = `${manifest.version}-verification.1`;
  await write(alternateRoot, "package.json", alternateManifest);
  run(
    "pnpm",
    ["pack", "--pack-destination", path.join(rollback, "vendor")],
    alternateRoot,
  );
  run(
    "pnpm",
    [
      "add",
      `./vendor/density-ui-${alternateManifest.version}.tgz`,
      "--ignore-workspace",
    ],
    rollback,
  );
  assert.equal(
    JSON.parse(
      await readFile(
        path.join(rollback, "node_modules/density-ui/package.json"),
        "utf8",
      ),
    ).version,
    alternateManifest.version,
  );
  await writeFile(path.join(rollback, "package.json"), snapshotManifest);
  await writeFile(path.join(rollback, "pnpm-lock.yaml"), snapshotLock);
  run("pnpm", ["install", "--frozen-lockfile", "--ignore-workspace"], rollback);
  assert.equal(
    JSON.parse(
      await readFile(
        path.join(rollback, "node_modules/density-ui/package.json"),
        "utf8",
      ),
    ).version,
    manifest.version,
  );
  report.checks.push(
    "Updated to a distinct verification archive and restored original manifest/lockfile/archive",
  );
  report.status = "passed";
  // Preserve fixtures for manual browser verification; every fixture was installed outside the workspace.
  report.fixtureDirectory = temporary;
} catch (error) {
  report.status = "failed";
  report.error = error.stack;
  throw error;
} finally {
  await writeFile(
    path.join(
      root,
      "artifacts/packages",
      `density-ui-${manifest.version}.verification.json`,
    ),
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(`Consumer fixtures: ${temporary}`);
}
