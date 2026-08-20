import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const packageDirectory = fileURLToPath(new URL("../", import.meta.url));
const sourceDirectory = join(packageDirectory, "src");

// These are anatomy or state treatments, not reusable surface styles.
const allowedDeclarations = new Set([
  "Badge/Badge.css:border",
  "ButtonGroup/ButtonGroup.css:border-radius",
  "Checkbox/Checkbox.css:box-shadow",
  "Field/Field.css:box-shadow",
  "MacTrafficLights/MacTrafficLights.css:border",
  "MacTrafficLights/MacTrafficLights.css:border-radius",
  "Progress/Progress.css:border-radius",
  "RadioGroup/RadioGroup.css:box-shadow",
  "Skeleton/Skeleton.css:border-radius",
  "Slider/Slider.css:border-radius",
  "Slider/Slider.css:box-shadow",
  "Spinner/Spinner.css:border",
  "Spinner/Spinner.css:border-radius",
  "Switch/Switch.css:border",
  "Tree/Tree.css:border",
  "Tree/Tree.css:border-radius",
  "ToggleGroup/ToggleGroup.css:border-radius",
  "charts/shared/Chart.css:border",
  "charts/shared/Chart.css:border-radius",
]);

const findCssFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const cssFiles = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) cssFiles.push(...(await findCssFiles(entryPath)));
    if (entry.isFile() && entry.name.endsWith(".css")) cssFiles.push(entryPath);
  }

  return cssFiles;
};

const violations = [];
for (const cssFile of await findCssFiles(sourceDirectory)) {
  const filePath = relative(sourceDirectory, cssFile);
  const source = await readFile(cssFile, "utf8");

  for (const [index, line] of source.split("\n").entries()) {
    const property = line.match(
      /^\s*(border|border-radius|box-shadow)\s*:/,
    )?.[1];
    if (property && !allowedDeclarations.has(`${filePath}:${property}`)) {
      violations.push(`${filePath}:${index + 1} (${property})`);
    }
  }
}

if (violations.length > 0) {
  console.error(
    "Use data-dn-border, data-dn-radius, or data-dn-shadow for reusable surface styles. Add only documented anatomy or state exceptions:\n" +
      violations.join("\n"),
  );
  process.exit(1);
}

console.log("Verified base UI surface styles use Density utilities.");
