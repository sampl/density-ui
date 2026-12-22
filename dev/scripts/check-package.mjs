import assert from "node:assert/strict";
import { isBuiltin } from "node:module";
import { access, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import ts from "typescript";

export async function checkPackage(directory = ".") {
  const manifest = JSON.parse(
    await readFile(path.join(directory, "package.json"), "utf8"),
  );
  assert.equal(manifest.name, "density-ui");
  assert(!manifest.exports["."], "Choose an explicit core or React entrypoint");
  assert(!manifest.scripts.prepare && !manifest.scripts.postinstall);
  for (const target of Object.values(manifest.exports).flatMap((value) =>
    typeof value === "string" ? [value] : Object.values(value),
  ))
    await access(path.join(directory, target));
  for (const target of Object.values(manifest.bin ?? {})) {
    const source = await readFile(path.join(directory, target), "utf8");
    assert(
      (await stat(path.join(directory, target))).mode & 0o111,
      `Bin is not executable: ${target}`,
    );
    assert(
      source.startsWith("#!/usr/bin/env node\n"),
      `Missing Node shebang: ${target}`,
    );
  }
  for (const dependencies of [
    manifest.dependencies,
    manifest.peerDependencies,
  ]) {
    for (const [name, version] of Object.entries(dependencies)) {
      assert(!/density-css|density-base-ui/.test(name));
      assert(!version.startsWith("workspace:"));
    }
  }
  async function walk(folder) {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) await walk(file);
      else {
        assert(
          !/\.map$|\.test\.|README|fixture/.test(file),
          `Excluded file: ${file}`,
        );
        const source = await readFile(file, "utf8");
        assert(
          !/density-css|density-base-ui|\/Users\/|workspace:/.test(source),
          `Private reference: ${file}`,
        );
        if (file.endsWith(".js") || file.endsWith(".d.ts")) {
          const declarations = file.endsWith(".d.ts");
          const specifiers = [];
          const syntax = ts.createSourceFile(
            file,
            source,
            ts.ScriptTarget.Latest,
            true,
            declarations ? ts.ScriptKind.TS : ts.ScriptKind.JS,
          );
          function visit(node) {
            if (
              (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
              node.moduleSpecifier &&
              ts.isStringLiteral(node.moduleSpecifier)
            )
              specifiers.push(node.moduleSpecifier.text);
            if (
              ts.isCallExpression(node) &&
              node.expression.kind === ts.SyntaxKind.ImportKeyword &&
              ts.isStringLiteral(node.arguments[0])
            )
              specifiers.push(node.arguments[0].text);
            if (
              ts.isImportTypeNode(node) &&
              ts.isLiteralTypeNode(node.argument) &&
              ts.isStringLiteral(node.argument.literal)
            )
              specifiers.push(node.argument.literal.text);
            ts.forEachChild(node, visit);
          }
          visit(syntax);
          for (const specifier of specifiers) {
            if (isBuiltin(specifier)) continue;
            if (!specifier.startsWith(".")) {
              const dependency = specifier.startsWith("@")
                ? specifier.split("/").slice(0, 2).join("/")
                : specifier.split("/")[0];
              assert(
                dependency in manifest.dependencies ||
                  dependency in manifest.peerDependencies,
                `Undeclared dependency ${specifier} in ${file}`,
              );
              continue;
            }
            assert(
              !/\.(?:ts|tsx|mjs)$/.test(specifier),
              `Source module reference ${specifier} in ${file}`,
            );
            const resolved = path.resolve(
              path.dirname(file),
              declarations ? specifier.replace(/\.js$/, ".d.ts") : specifier,
            );
            assert(
              resolved.startsWith(path.resolve(directory, "dist") + path.sep),
              `Module escapes distribution: ${specifier} in ${file}`,
            );
            await access(resolved);
          }
        }
        if (file.endsWith(".js"))
          assert(
            !/import\s+["'][^"']+\.css/.test(source),
            `Implicit CSS: ${file}`,
          );
      }
    }
  }
  await walk(path.join(directory, "dist"));
  const react = await readFile(
    path.join(directory, "dist/react/index.js"),
    "utf8",
  );
  assert(
    !react.includes("component-api"),
    "Metadata must not be imported by components",
  );
  const coreCss = await readFile(path.join(directory, "dist/core.css"), "utf8");
  const reactCss = await readFile(
    path.join(directory, "dist/react.css"),
    "utf8",
  );
  assert(
    coreCss.includes(":where([data-dn-title-pair])"),
    "Title pairs must ship in Core CSS",
  );
  assert(
    !reactCss.includes(":where([data-dn-title-pair])"),
    "React CSS must not duplicate the Core title-pair primitive",
  );
  const core = await readFile(
    path.join(directory, "dist/core/index.js"),
    "utf8",
  );
  assert(!/react|document\.|window\.|tooling/.test(core));
  async function skillLinks(file) {
    const content = await readFile(file, "utf8");
    for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
      if (!target.startsWith("http") && !target.startsWith("#"))
        await access(path.resolve(path.dirname(file), target.split("#")[0]));
    }
  }
  await skillLinks(path.join(directory, "skills/SKILL.md"));
  for (const entry of await readdir(path.join(directory, "skills/resources"), {
    recursive: true,
    withFileTypes: true,
  }))
    if (!entry.isDirectory())
      await skillLinks(path.join(entry.parentPath, entry.name));
  console.log(
    "Verified public exports, dependency boundaries, CSS isolation, declarations, and skill links.",
  );
}
if (process.argv[1]?.endsWith("check-package.mjs"))
  await checkPackage(process.argv[2]);
