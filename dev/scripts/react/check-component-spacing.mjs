import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import postcss from "postcss";
import * as cssTree from "css-tree";
import ts from "typescript";

const repositoryDirectory = fileURLToPath(new URL("../../..", import.meta.url));
const sourceRoots = ["components", "shared", "charts"];
const excludedDirectories = new Set([
  "generated",
  "test",
  "tests",
  "__tests__",
  "fixtures",
]);
const extensions = new Set([".css", ".ts", ".tsx"]);
const message =
  "Prefer shared --dn-padding-* lengths instead of --dn-size-current-gap for component spacing; review geometry and public gap contracts before migrating.";
const gapReferences = (source) =>
  source.matchAll(/var\(\s*--dn-size-current-gap(?=\s*[,\)])/g);

// Keep source offsets stable while excluding CSS comments from references.
const withoutCssComments = (source) =>
  source.replace(/\/\*[\s\S]*?\*\//g, (comment) =>
    comment.replace(/[^\r\n]/g, " "),
  );

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((left, right) =>
    left.name.localeCompare(right.name),
  )) {
    const path = join(directory, entry.name);
    if (entry.isDirectory() && !excludedDirectories.has(entry.name))
      files.push(...(await sourceFiles(path)));
    if (
      entry.isFile() &&
      extensions.has(extname(entry.name)) &&
      !/\.(?:test|spec)\./.test(entry.name) &&
      !entry.name.endsWith(".d.ts")
    )
      files.push(path);
  }
  return files;
}

function referenceOffsets(source, file) {
  const offsets = [];
  if (extname(file) === ".css") {
    const css = withoutCssComments(source);
    postcss.parse(css, { from: file }).walkDecls((declaration) => {
      const start = declaration.source.start.offset;
      const end = declaration.source.end.offset;
      const text = css.slice(start, end);
      if (![...gapReferences(text)].length) return;
      const valueStart = text.indexOf(":") + 1;
      const value = text.slice(valueStart).replace(/;\s*$/, "");
      const parsed = cssTree.parse(value, {
        context: "value",
        positions: true,
        parseCustomProperty: true,
      });
      cssTree.walk(parsed, (node) => {
        if (
          node.type === "Function" &&
          node.name === "var" &&
          node.children.first?.type === "Identifier" &&
          node.children.first.name === "--dn-size-current-gap"
        ) {
          offsets.push(start + valueStart + node.loc.start.offset);
        }
      });
    });
    return offsets;
  }
  const parsed = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
  );
  if (parsed.parseDiagnostics.length > 0) {
    throw new Error(
      `${file}: ${ts.flattenDiagnosticMessageText(parsed.parseDiagnostics[0].messageText, "\n")}`,
    );
  }
  function visit(node) {
    if (
      ts.isStringLiteralLike(node) ||
      [
        ts.SyntaxKind.TemplateHead,
        ts.SyntaxKind.TemplateMiddle,
        ts.SyntaxKind.TemplateTail,
      ].includes(node.kind)
    ) {
      const start = node.getStart(parsed);
      for (const match of gapReferences(
        withoutCssComments(node.getText(parsed)),
      ))
        offsets.push(start + match.index);
    }
    ts.forEachChild(node, visit);
  }
  visit(parsed);
  return offsets;
}

export async function inspectComponentSpacing({
  packageDirectory = repositoryDirectory,
} = {}) {
  const warnings = [];
  for (const root of sourceRoots) {
    for (const file of await sourceFiles(
      join(packageDirectory, "src/react", root),
    )) {
      const source = await readFile(file, "utf8");
      for (const offset of referenceOffsets(source, file)) {
        const preceding = source.slice(0, offset);
        warnings.push({
          file: relative(packageDirectory, file).replaceAll("\\", "/"),
          line: preceding.split("\n").length,
          column: offset - preceding.lastIndexOf("\n"),
          severity: "warning",
          message,
        });
      }
    }
  }
  return warnings;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const warnings = await inspectComponentSpacing();
    for (const warning of warnings)
      console.warn(
        `${warning.file}:${warning.line}:${warning.column} warning ${warning.message}`,
      );
    console.log(
      `Component spacing: ${warnings.length} current-gap references in ${new Set(warnings.map(({ file }) => file)).size} files (warnings only).`,
    );
  } catch (error) {
    console.error(`Component spacing check failed: ${error.message}`);
    process.exitCode = 1;
  }
}
