import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const packageDirectory = resolve(currentDirectory, "..");
const baseUiIndexPath = resolve(packageDirectory, "../src/react/index.ts");
const componentDocsDirectory = resolve(
  packageDirectory,
  "src/content/docs/components",
);
const componentIndexPath = resolve(
  packageDirectory,
  "src/data/componentIndex.json",
);
const componentApiPath = resolve(
  packageDirectory,
  "../src/react/component-api/generated/component-api.json",
);
const componentApiTablePath = resolve(
  packageDirectory,
  "src/components/docs/ComponentApiTable.astro",
);
const externalCatalogs = [
  "shadcn",
  "baseUi",
  "radixPrimitives",
  "radixThemes",
  "mui",
  "antDesign",
].sort();

const kebabCase = (value) => {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
};

const indexSource = readFileSync(baseUiIndexPath, "utf8");
const componentExportModules = Array.from(
  indexSource.matchAll(
    /^export\s*\{\s*([^}]+?)\s*\}\s*from "\.\/components\/([A-Z][A-Za-z0-9]*)\/[A-Za-z0-9]+";/gm,
  ),
  ([, exportNames, moduleName]) => ({
    exportNames: exportNames
      .split(",")
      .map((exportName) => exportName.trim())
      .filter((exportName) => /^[A-Z][A-Za-z0-9]*$/.test(exportName)),
    id: kebabCase(moduleName),
  }),
).filter(
  (componentExportModule) => componentExportModule.exportNames.length > 0,
);
if (componentExportModules.length === 0)
  throw new Error("No React component exports were discovered");
const componentDocs = readdirSync(componentDocsDirectory)
  .filter((fileName) => fileName.endsWith(".mdx") && fileName !== "index.mdx")
  .map((fileName) => ({
    id: fileName.slice(0, -".mdx".length),
    source: readFileSync(resolve(componentDocsDirectory, fileName), "utf8"),
  }));
const componentDocsIds = new Set(componentDocs.map(({ id }) => id));
const errors = [];

for (const componentDoc of componentDocs) {
  if (
    !componentDoc.source.includes(
      'import DocsTabs from "../../../components/docs/DocsTabs.astro";',
    )
  ) {
    errors.push(`Component docs ${componentDoc.id} must import DocsTabs.`);
  }

  const tabsMatch = componentDoc.source.match(
    /<DocsTabs>\s*<Fragment slot="documentation">([\s\S]*?)<\/Fragment>\s*<Fragment slot="api">([\s\S]*?)<\/Fragment>\s*<\/DocsTabs>/,
  );
  if (!tabsMatch) {
    errors.push(
      `Component docs ${componentDoc.id} must use Documentation and API DocsTabs panels.`,
    );
    continue;
  }

  const apiContent = tabsMatch[2];
  const usesGeneratedApiTable = apiContent.match(
    /<ComponentApiTable\s+component="([A-Za-z][A-Za-z0-9]*)"\s*\/>/,
  );
  const usesMarkdownApiTable = /^\|.+\|\r?\n\|[\s:|-]+\|/m.test(apiContent);
  if (/^###\s+/m.test(componentDoc.source)) {
    errors.push(`Component docs ${componentDoc.id} cannot use h3 headings.`);
  }
  if (/^#{1,6}\s+/m.test(apiContent)) {
    errors.push(
      `Component docs ${componentDoc.id} API panel cannot include headings.`,
    );
  }
  if (!usesGeneratedApiTable && !usesMarkdownApiTable) {
    errors.push(
      `Component docs ${componentDoc.id} API panel must contain a props table or ComponentApiTable.`,
    );
  }

  if (usesGeneratedApiTable) {
    if (usesMarkdownApiTable) {
      errors.push(
        `Component docs ${componentDoc.id} cannot keep a hand-authored API table beside ComponentApiTable.`,
      );
    }

    if (
      !componentDoc.source.includes(
        'import ComponentApiTable from "../../../components/docs/ComponentApiTable.astro";',
      )
    ) {
      errors.push(
        `Component docs ${componentDoc.id} must import ComponentApiTable.`,
      );
    }

    if (kebabCase(usesGeneratedApiTable[1]) !== componentDoc.id) {
      errors.push(
        `Component docs ${componentDoc.id} must use matching ComponentApiTable metadata.`,
      );
    }
  }
}
const componentIndex = JSON.parse(readFileSync(componentIndexPath, "utf8"));
const componentApiMetadata = JSON.parse(readFileSync(componentApiPath, "utf8"));

if (
  componentApiMetadata.version !== 2 ||
  !Array.isArray(componentApiMetadata.components)
) {
  errors.push("Component API metadata must use the supported versioned shape.");
}
const componentApiNames = new Set(
  Array.isArray(componentApiMetadata.components)
    ? componentApiMetadata.components.map((component) => component?.name)
    : [],
);
const componentApiComponents = Array.isArray(componentApiMetadata.components)
  ? componentApiMetadata.components
  : [];

// Generated metadata is the public API source of truth for every documented
// component.
for (const componentDoc of componentDocs) {
  const componentMetadata = componentApiComponents.find(
    (component) => kebabCase(component?.name ?? "") === componentDoc.id,
  );

  if (
    componentMetadata &&
    !componentDoc.source.includes(
      `<ComponentApiTable component="${componentMetadata.name}" />`,
    )
  ) {
    errors.push(
      `Component docs ${componentDoc.id} must use generated API metadata ${componentMetadata.name}.`,
    );
  }
}

// These components exercise the four public API shapes before page migrations
// expand further: a control, overlay, collection, and chart. The docs use the
// shared renderer, while this explicit mapping keeps a changed extraction
// from silently changing which rows the public docs expose.
const representativeApiContracts = [
  {
    id: "button",
    name: "Button",
    props: [
      "appearance",
      "color",
      "emphasis",
      "hoverVisibility",
      "padding",
      "radius",
      "selected",
      "showChevron",
      "size",
      "square",
      "working",
    ],
    passthroughSources: ["base-ui"],
  },
  {
    id: "dialog",
    name: "Dialog",
    props: [
      "actions",
      "children",
      "childrenEnd",
      "childrenStart",
      "closeLabel",
      "dismissable",
      "emphasis",
      "padding",
      "size",
      "subtitle",
      "title",
      "trigger",
    ],
    passthroughSources: ["native"],
  },
  {
    id: "radio-group",
    name: "RadioGroup",
    props: [
      "emphasis",
      "errorMessage",
      "fieldOrientation",
      "hint",
      "items",
      "label",
      "size",
      "textOrientation",
    ],
    passthroughSources: ["native"],
  },
  {
    id: "area-chart",
    name: "AreaChart",
    props: [
      "animate",
      "childrenEnd",
      "childrenStart",
      "color",
      "data",
      "emphasis",
      "height",
      "padding",
      "scrubber",
      "size",
      "spark",
      "subtitle",
      "title",
      "tooltip",
      "yDomain",
    ],
    passthroughSources: ["native"],
  },
];

const componentApiTableSource = readFileSync(componentApiTablePath, "utf8");

if (
  !componentApiTableSource.includes(
    "const densityProps = componentMetadata.props;",
  ) ||
  componentApiTableSource.includes("<th>Source</th>")
) {
  errors.push(
    "ComponentApiTable must render generated Density API rows without a Source column.",
  );
}

if (
  !componentApiTableSource.includes('<Check aria-hidden="true"') ||
  !componentApiTableSource.includes(
    '<span class="component-api-visually-hidden">Required</span>',
  ) ||
  !componentApiTableSource.includes(
    '<span class="component-api-visually-hidden">Not required</span>',
  )
) {
  errors.push(
    "ComponentApiTable must expose required and not-required states to assistive technology.",
  );
}

if (
  !componentApiTableSource.includes(
    "const passthrough = componentMetadata.passthrough;",
  ) ||
  !componentApiTableSource.includes(
    "They are passed through and intentionally kept out of this focused Density API table.",
  )
) {
  errors.push(
    "ComponentApiTable must keep native, Base UI, and external passthrough props in a separate section.",
  );
}

for (const representativeContract of representativeApiContracts) {
  const component = componentApiComponents.find(
    (candidate) => candidate?.name === representativeContract.name,
  );
  const componentDoc = componentDocs.find(
    (candidate) => candidate.id === representativeContract.id,
  );

  if (!component) {
    errors.push(
      `Representative API metadata is missing ${representativeContract.name}.`,
    );
    continue;
  }

  const actualProps = Array.isArray(component.props)
    ? component.props.map(({ name }) => name)
    : [];
  if (
    JSON.stringify(actualProps) !== JSON.stringify(representativeContract.props)
  ) {
    errors.push(
      `Representative API metadata for ${representativeContract.name} has unexpected public props.`,
    );
  }

  const actualPassthroughSources = component.passthrough?.sources ?? [];
  if (
    JSON.stringify(actualPassthroughSources) !==
    JSON.stringify(representativeContract.passthroughSources)
  ) {
    errors.push(
      `Representative API metadata for ${representativeContract.name} has unexpected passthrough sources.`,
    );
  }

  if (
    !componentDoc?.source.includes(
      `<ComponentApiTable component="${representativeContract.name}" />`,
    )
  ) {
    errors.push(
      `Representative docs ${representativeContract.id} must map directly to ${representativeContract.name} API metadata.`,
    );
  }
}

if (!Array.isArray(componentIndex)) {
  errors.push("Component index must be an array.");
}

const componentIds = new Set();
const densityDocsUrls = new Set();
const builtComponentIds = new Set();

for (const component of Array.isArray(componentIndex) ? componentIndex : []) {
  if (!component || typeof component !== "object") {
    errors.push("Component index contains a non-object entry.");
    continue;
  }

  const { aliases, category, densityDocsUrl, external, id, name, status } =
    component;

  if (
    (aliases !== undefined &&
      (!Array.isArray(aliases) ||
        aliases.some((value) => typeof value !== "string"))) ||
    typeof id !== "string" ||
    typeof name !== "string" ||
    typeof category !== "string" ||
    !["built", "planned"].includes(status)
  ) {
    errors.push(
      `Component index entry has an invalid shape: ${JSON.stringify(component)}.`,
    );
    continue;
  }

  if (componentIds.has(id)) {
    errors.push(`Component index contains duplicate id: ${id}.`);
  }
  componentIds.add(id);

  if (!external || typeof external !== "object") {
    errors.push(`Component index entry ${id} must include external docs URLs.`);
  } else {
    const externalCatalogNames = Object.keys(external).sort();

    if (externalCatalogNames.join(",") !== externalCatalogs.join(",")) {
      errors.push(
        `Component index entry ${id} has invalid external catalog keys.`,
      );
    }

    for (const catalog of externalCatalogs) {
      const externalDocsUrl = external[catalog];
      if (
        externalDocsUrl !== null &&
        (typeof externalDocsUrl !== "string" ||
          !externalDocsUrl.startsWith("https://"))
      ) {
        errors.push(
          `Component index entry ${id} has an invalid ${catalog} docs URL.`,
        );
      }
    }
  }

  if (status === "built") {
    const expectedDocsUrl = `/docs/components/${id}/`;

    if (densityDocsUrl !== expectedDocsUrl) {
      errors.push(
        `Built component ${id} must use Density docs URL ${expectedDocsUrl}.`,
      );
    }
    if (densityDocsUrls.has(densityDocsUrl)) {
      errors.push(
        `Component index contains duplicate Density docs URL: ${densityDocsUrl}.`,
      );
    }

    densityDocsUrls.add(densityDocsUrl);
    builtComponentIds.add(id);
  } else if (densityDocsUrl !== null) {
    errors.push(`Planned component ${id} cannot have a Density docs URL.`);
  }
}

for (const componentExportModule of componentExportModules) {
  const componentDocsId = componentExportModule.id;

  if (!componentDocsIds.has(componentDocsId)) {
    errors.push(
      `Missing Density docs for density-react exports ${componentExportModule.exportNames.join(", ")} (expected ${componentDocsId}).`,
    );
  }

  if (!builtComponentIds.has(componentDocsId)) {
    errors.push(
      `Missing built component index entry for density-react exports ${componentExportModule.exportNames.join(", ")} (expected ${componentDocsId}).`,
    );
  }
}

for (const componentDocsId of componentDocsIds) {
  if (!builtComponentIds.has(componentDocsId)) {
    errors.push(
      `Missing built component index entry for Density docs ${componentDocsId}.`,
    );
  }
}

for (const builtComponentId of builtComponentIds) {
  if (!componentDocsIds.has(builtComponentId)) {
    errors.push(
      `Missing Density docs for built component index entry ${builtComponentId}.`,
    );
  }
}

for (const componentDoc of componentDocs) {
  const componentApiTableMatch = componentDoc.source.match(
    /<ComponentApiTable\s+component="([A-Za-z][A-Za-z0-9]*)"\s*\/>/,
  );
  if (
    componentApiTableMatch &&
    !componentApiNames.has(componentApiTableMatch[1])
  ) {
    errors.push(
      `Component docs ${componentDoc.id} references missing API metadata ${componentApiTableMatch[1]}.`,
    );
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Validated ${componentExportModules.length} density-react component modules, ${componentDocsIds.size} component docs, and ${builtComponentIds.size} built component index entries.`,
);
