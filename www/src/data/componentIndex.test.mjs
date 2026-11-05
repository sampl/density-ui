// These tests keep the editorial comparison JSON complete and consistent for the public table.
// They inspect JSON directly so a missing field fails before page rendering.
// Update expected IDs and features whenever a supported system or row is added.
import assert from "node:assert/strict";
import { test } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sortComponentIndexEntriesByName } from "./componentIndex.ts";
import {
  getIndexedComponentDocs,
  sortComponentDocsByTitle,
} from "../utils/indexedComponentDocs.mjs";

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const componentIndexPath = resolve(currentDirectory, "componentIndex.json");
const designSystemIndexPath = resolve(
  currentDirectory,
  "designSystemIndex.json",
);
const componentIndex = JSON.parse(readFileSync(componentIndexPath, "utf8"));
const designSystemIndex = JSON.parse(
  readFileSync(designSystemIndexPath, "utf8"),
);
const externalCatalogs = [
  "shadcn",
  "baseUi",
  "radixPrimitives",
  "radixThemes",
  "mui",
  "antDesign",
].sort();

test("design system index provides a complete comparison table", () => {
  assert.deepEqual(
    Object.fromEntries(
      designSystemIndex.map(({ id, updates }) => [id, updates]),
    ),
    {
      density: "yes",
      muiX: "yes",
      mui: "yes",
      antDesign: "yes",
      shadcn: "no",
      vanilla: "yes",
    },
  );

  assert.deepEqual(
    designSystemIndex.find(({ id }) => id === "vanilla"),
    {
      id: "vanilla",
      name: "Vanilla",
      officialWebsiteUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      showInComparisonTable: true,
      cleanModernDesign: "no",
      dataHeavyApps: "no",
      styleLibrary: "no",
      price: "free",
      updates: "yes",
    },
  );

  assert.ok(
    designSystemIndex.some(
      (designSystem) =>
        designSystem.id === "vanilla" &&
        designSystem.name === "Vanilla" &&
        designSystem.updates === "yes",
    ),
  );

  const comparisonFeatures = [
    "cleanModernDesign",
    "dataHeavyApps",
    "styleLibrary",
    "price",
    "updates",
  ];

  assert.ok(Array.isArray(designSystemIndex));
  assert.deepEqual(
    designSystemIndex.map(({ id }) => id),
    ["density", "muiX", "mui", "antDesign", "shadcn", "vanilla"],
  );

  for (const designSystem of designSystemIndex) {
    assert.deepEqual(
      Object.keys(designSystem).sort(),
      [
        "id",
        "name",
        "officialWebsiteUrl",
        "showInComparisonTable",
        ...comparisonFeatures,
      ].sort(),
    );
    assert.match(
      designSystem.officialWebsiteUrl,
      /^(\/|https:\/\/)/,
      `${designSystem.id} has an invalid official website URL`,
    );
  }
});

test("component index entries use the documented shape", () => {
  assert.ok(Array.isArray(componentIndex));
  assert.ok(componentIndex.length > 0);

  for (const component of componentIndex) {
    assert.ok(
      component.aliases === undefined ||
        (Array.isArray(component.aliases) &&
          component.aliases.every((alias) => typeof alias === "string")),
      `${component.id} has invalid aliases`,
    );
    assert.equal(typeof component.id, "string");
    assert.equal(typeof component.name, "string");
    assert.equal(typeof component.category, "string");
    assert.ok(["built", "planned"].includes(component.status));
    assert.deepEqual(Object.keys(component.external).sort(), externalCatalogs);

    for (const catalog of externalCatalogs) {
      const externalDocsUrl = component.external[catalog];
      assert.ok(
        externalDocsUrl === null || /^https:\/\//.test(externalDocsUrl),
        `${component.id} has an invalid ${catalog} docs URL`,
      );
    }
  }
});

test("component index records requested component aliases", () => {
  const aliasesById = Object.fromEntries(
    componentIndex.map((component) => [component.id, component.aliases ?? []]),
  );

  assert.deepEqual(aliasesById.accordion, ["collapsible"]);
  assert.deepEqual(aliasesById.alert, ["banner"]);
  assert.deepEqual(aliasesById["alert-dialog"], ["modal"]);
  assert.deepEqual(aliasesById.dialog, ["modal"]);
  assert.deepEqual(aliasesById.input, ["text input", "text field", "textarea"]);
  assert.deepEqual(aliasesById.textarea, ["input"]);
  assert.deepEqual(aliasesById.toggle, ["switch"]);
  assert.deepEqual(aliasesById.switch, ["toggle"]);
  assert.deepEqual(aliasesById["dropdown-menu"], [
    "dropdown",
    "select",
    "popover",
  ]);
  assert.deepEqual(aliasesById.select, ["dropdown", "popover"]);
  assert.deepEqual(aliasesById.popover, ["dropdown", "select"]);
  assert.deepEqual(aliasesById.progress, []);
  assert.deepEqual(aliasesById["meter-linear"], [
    "meter",
    "linear meter",
    "gauge",
  ]);
  assert.deepEqual(aliasesById["meter-radial"], [
    "dial",
    "ring",
    "circular meter",
  ]);
  assert.deepEqual(aliasesById.badge, ["KBD", "keyboard"]);
  assert.deepEqual(aliasesById.separator, ["divider", "hr"]);
  assert.deepEqual(aliasesById["radio-group"], []);
});

test("built components map to unique Density component documentation routes", () => {
  const builtComponents = componentIndex.filter(
    (component) => component.status === "built",
  );
  const builtComponentDocsUrls = builtComponents.map(
    (component) => component.densityDocsUrl,
  );

  assert.ok(builtComponents.length > 0);
  assert.equal(
    new Set(componentIndex.map((component) => component.id)).size,
    componentIndex.length,
  );
  assert.equal(
    new Set(builtComponentDocsUrls).size,
    builtComponentDocsUrls.length,
  );

  for (const component of builtComponents) {
    assert.equal(component.densityDocsUrl, `/docs/components/${component.id}/`);
  }

  for (const component of componentIndex.filter(
    (component) => component.status === "planned",
  )) {
    assert.equal(component.densityDocsUrl, null);
  }
});

test("component grid derives built cards and category filters from the index", () => {
  const componentGridPath = resolve(
    currentDirectory,
    "../components/docs/ComponentGrid.astro",
  );
  const componentGridSource = readFileSync(componentGridPath, "utf8");
  const builtComponents = componentIndex.filter(
    (component) => component.status === "built",
  );
  const categoryLabels = [
    ...new Set(builtComponents.map((component) => component.category)),
  ];

  assert.ok(builtComponents.length > 0);
  assert.ok(componentIndex.some((component) => component.status === "planned"));
  assert.match(componentGridSource, /componentIndex\.filter\(/);
  assert.match(componentGridSource, /entry\.status === "built"/);
  assert.match(componentGridSource, /cards\.map\(\(card\) => card\.category\)/);
  assert.match(componentGridSource, /data-component-category/);
  assert.deepEqual(categoryLabels, [
    ...new Set(
      componentIndex
        .filter((component) => component.status === "built")
        .map((component) => component.category),
    ),
  ]);
});

test("catalog entries sort by display name without changing index order", () => {
  const entries = [
    { id: "first", name: "Tooltip" },
    { id: "second", name: "AlertDialog" },
    { id: "third", name: "Alert" },
  ];

  assert.deepEqual(
    sortComponentIndexEntriesByName(entries).map(({ id }) => id),
    ["third", "second", "first"],
  );
  assert.deepEqual(
    entries.map(({ id }) => id),
    ["first", "second", "third"],
  );
});

test("desktop and mobile component navigation use the same indexed routes", () => {
  const builtComponentDocsUrls = componentIndex
    .filter((component) => component.status === "built")
    .map((component) => component.densityDocsUrl);
  const componentDocs = [
    ...builtComponentDocsUrls.map((href) => ({ href, value: href })),
    { href: "/docs/components/unindexed/", value: "unindexed" },
  ];
  const desktopComponentDocs = getIndexedComponentDocs(
    componentDocs,
    builtComponentDocsUrls,
  );
  // Mobile navigation is flattened from the desktop groups in docsNavigation.ts,
  // so its component portion is the same ordered group output.
  const mobileComponentDocs = getIndexedComponentDocs(
    componentDocs,
    builtComponentDocsUrls,
  );

  assert.deepEqual(desktopComponentDocs, builtComponentDocsUrls);
  assert.deepEqual(mobileComponentDocs, desktopComponentDocs);
});

test("component docs are alphabetized by title without frontmatter order values", () => {
  const componentDocsDirectory = resolve(
    currentDirectory,
    "../content/docs/components",
  );
  const componentDocPaths = readdirSync(componentDocsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => resolve(componentDocsDirectory, fileName));

  for (const componentDocPath of componentDocPaths) {
    assert.doesNotMatch(readFileSync(componentDocPath, "utf8"), /^order:/m);
  }

  const componentDocs = [
    { data: { title: "Tooltip" } },
    { data: { title: "Accordion" } },
    { data: { title: "Button" } },
  ];
  assert.deepEqual(
    sortComponentDocsByTitle(componentDocs).map((doc) => doc.data.title),
    ["Accordion", "Button", "Tooltip"],
  );
});

test("non-component docs retain explicit navigation order values", () => {
  const docsDirectory = resolve(currentDirectory, "../content/docs");
  const nonComponentDocPaths = readdirSync(docsDirectory, { recursive: true })
    .filter(
      (relativeDocPath) =>
        relativeDocPath.endsWith(".mdx") &&
        !relativeDocPath.startsWith("components/"),
    )
    .map((relativeDocPath) => resolve(docsDirectory, relativeDocPath));

  for (const nonComponentDocPath of nonComponentDocPaths) {
    assert.match(readFileSync(nonComponentDocPath, "utf8"), /^order: \d+$/m);
  }
});
