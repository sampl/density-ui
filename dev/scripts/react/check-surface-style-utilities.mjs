import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const packageDirectory = fileURLToPath(new URL("../../..", import.meta.url));
const sourceDirectory = join(packageDirectory, "src/react");

// These are anatomy or state treatments, not reusable surface styles.
const allowedDeclarations = new Set([
  "components/Badge/Badge.css:border",
  // Keyboard keys use a physical border with a heavier lower edge for key anatomy.
  "components/KeyboardShortcut/KeyboardShortcut.css:border",
  "components/ButtonGroup/ButtonGroup.css:border-radius",
  "components/Checkbox/Checkbox.css:box-shadow",
  // Native color controls reset browser chrome; swatch pseudo-elements cannot receive utilities.
  "components/ColorPicker/ColorPicker.css:border",
  // Native swatches inherit the input's shared radius through their pseudo-elements.
  "components/ColorPicker/ColorPicker.css:border-radius",
  // Content resets native hr borders so its background hairline stays consistent.
  "components/Content/Content.css:border",
  // Content owns rounded code-block anatomy for arbitrary nested prose markup.
  "components/Content/Content.css:border-radius",
  "components/Field/Field.css:box-shadow",
  // MapMarker resets the native popover trigger button without affecting its focus outline.
  "components/MapMarker/MapMarker.css:border",
  "components/Window/Window.css:border",
  "components/Window/Window.css:border-radius",
  "components/Progress/Progress.css:border-radius",
  "components/RadioGroup/RadioGroup.css:box-shadow",
  "components/Skeleton/Skeleton.css:border-radius",
  // Separator resets native hr borders so its background hairline stays consistent.
  "components/Separator/Separator.css:border",
  "components/Slider/Slider.css:border-radius",
  "components/Slider/Slider.css:box-shadow",
  "components/Spinner/Spinner.css:border",
  "components/Spinner/Spinner.css:border-radius",
  "components/Switch/Switch.css:border",
  // Switch scales thumb rounding to preserve the track's radius proportions.
  "components/Switch/Switch.css:border-radius",
  // Well rows clear clickable borders so the moving selection shadow owns elevation.
  "components/Tabs/Tabs.css:border",
  "components/Tree/Tree.css:border",
  "components/Tree/Tree.css:border-radius",
  "components/ToggleGroup/ToggleGroup.css:border-radius",
  // Zoom restores standalone button corners when the horizontal slider separates them.
  "components/Zoom/Zoom.css:border-radius",
  "charts/shared/Chart.css:border",
  "charts/shared/Chart.css:border-radius",
  // The frame owns the border; its editable input resets the native border.
  "shared/InputFrame.css:border",
  // Selected cards keep their inner perimeter separate from the keyboard outline.
  "shared/choiceCard.css:border",
  "shared/choiceCard.css:border-radius",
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
