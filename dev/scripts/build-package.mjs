import { build } from "vite";
import { spawnSync } from "node:child_process";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { densityThemes } from "../../src/theme/index.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
process.chdir(root);
export function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.status !== 0)
    throw new Error(`${command} failed (${result.status})`);
}
await rm("dist", { recursive: true, force: true });
run("node", ["dev/scripts/react/check-component-api.mjs"]);
run("node", ["dev/scripts/theme/generate-types.mjs", "--check"]);
run("node", ["dev/scripts/theme/generate-semantic-colors.mjs", "--check"]);
const manifest = JSON.parse(await readFile("package.json", "utf8"));
const external = (id) =>
  [
    ...Object.keys(manifest.dependencies),
    ...Object.keys(manifest.peerDependencies),
  ].some((name) => id === name || id.startsWith(`${name}/`));
await build({
  configFile: false,
  build: {
    emptyOutDir: false,
    sourcemap: false,
    minify: false,
    lib: {
      entry: {
        "core/index": "src/core/index.ts",
        "react/index": "src/react/index.ts",
        "react/component-api/index": "src/react/component-api/index.ts",
      },
      formats: ["es"],
      cssFileName: "react",
    },
    rollupOptions: {
      external,
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        assetFileNames: "[name][extname]",
      },
    },
  },
});
// Build each global CSS entry independently to keep themes and reset out of React CSS.
for (const name of ["core", "themes"]) {
  const temporary = `dist/.${name}-css`;
  await build({
    configFile: false,
    build: {
      emptyOutDir: false,
      outDir: temporary,
      lib: {
        entry: `dev/scripts/${name}-css-entry.mjs`,
        formats: ["es"],
        cssFileName: name,
      },
    },
  });
  await cp(`${temporary}/${name}.css`, `dist/${name}.css`);
  await rm(temporary, { recursive: true });
}
await mkdir("dist/themes", { recursive: true });
for (const { id } of densityThemes)
  await cp(`src/theme/themes/${id}.css`, `dist/themes/${id}.css`);
run("pnpm", ["exec", "tsc", "--project", "tsconfig.build.json"]);
await cp("src/core/depths.d.mts", "dist/core/depths.d.ts");
// The framework-neutral helpers and lint plugins are authored ESM with hand-written declarations.
for (const [source, target] of [
  ["theme/index", "theme/index"],
  ["theme/validate", "theme/validate"],
  ["core/variables", "core/variables"],
  ["core/tooling/eslint-density-tokens", "core/tooling/eslint-density-tokens"],
  [
    "core/tooling/stylelint-density-colors",
    "core/tooling/stylelint-density-colors",
  ],
  ["react/tooling/eslint-density-react", "react/tooling/eslint-density-react"],
]) {
  await mkdir(path.dirname(`dist/${target}`), { recursive: true });
  await writeFile(
    `dist/${target}.js`,
    (await readFile(`src/${source}.mjs`, "utf8")).replaceAll('.mjs"', '.js"'),
  );
  await cp(`src/${source}.d.ts`, `dist/${target}.d.ts`);
}
for (const helper of ["contrast", "defaults", "depths", "palette"]) {
  await writeFile(
    `dist/theme/${helper}.js`,
    (await readFile(`src/theme/${helper}.mjs`, "utf8")).replaceAll(
      '.mjs"',
      '.js"',
    ),
  );
}
await writeFile(
  "dist/theme/cli.js",
  (await readFile("src/theme/cli.mjs", "utf8")).replaceAll('.mjs"', '.js"'),
  { mode: 0o755 },
);
// NodeNext requires explicit relative JS extensions in declarations too.
async function declarations(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await declarations(file);
    else if (file.endsWith(".d.ts")) {
      const source = (await readFile(file, "utf8")).replace(
        /import ["'][^"']+\.css["'];?\n/g,
        "",
      );
      await writeFile(
        file,
        source.replace(
          /(from\s+|import\s*\()(["'])(\.[^"']+)\2/g,
          (match, prefix, quote, specifier) => {
            if (specifier.endsWith(".mjs"))
              specifier = specifier.slice(0, -4) + ".js";
            else if (!/\.(js|json|css)$/.test(specifier)) specifier += ".js";
            return `${prefix}${quote}${specifier}${quote}`;
          },
        ),
      );
    }
  }
}
await declarations("dist");
run("node", ["dev/scripts/check-package.mjs"]);
run("pnpm", ["--dir", "previews/components", "ts"]);
run("pnpm", ["--dir", "previews/theme", "ts"]);
run("pnpm", ["--dir", "previews/core", "ts"]);
