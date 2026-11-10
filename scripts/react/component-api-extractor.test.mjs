import assert from "node:assert/strict";
import { test } from "vitest";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  extractComponentApi,
  validateComponentApiAnnotations,
} from "./component-api-extractor.mjs";

const fixturesDirectory = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixtures/component-api",
);

test("extracts public component props from representative component families", () => {
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
  });

  assert.deepEqual(
    metadata.components.map((component) => component.name),
    [
      "Chart",
      "Collection",
      "ExternalControl",
      "Overlay",
      "Reading",
      "SimpleControl",
    ],
  );
  assert.deepEqual(
    metadata.components.find((component) => component.name === "SimpleControl")
      ?.props,
    [
      {
        name: "disabled",
        required: false,
        type: "boolean",
        values: ["false", "true"],
        defaultValue: "false",
      },
      {
        name: "size",
        required: true,
        type: '\"small\" | \"large\"',
        values: ["small", "large"],
        description: "Visible size.",
      },
    ],
  );
  assert.deepEqual(
    metadata.components
      .find((component) => component.name === "Overlay")
      ?.props.map((prop) => prop.name),
    ["id", "onOpenChange", "open"],
  );
  assert.equal(
    metadata.components
      .find((component) => component.name === "Chart")
      ?.props.every((prop) => !("source" in prop)),
    true,
  );
});

test("includes mutually exclusive union props in the public API", () => {
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
  });
  const reading = metadata.components.find(
    (component) => component.name === "Reading",
  );

  assert.deepEqual(
    reading?.props.map((prop) => prop.name),
    ["items", "label", "segments", "value"],
  );
  assert.equal(
    reading?.props.find((prop) => prop.name === "value")?.required,
    false,
  );
  assert.equal(
    reading?.props.find((prop) => prop.name === "segments")?.type,
    "number",
  );
  assert.deepEqual(
    validateComponentApiAnnotations(metadata, {
      Reading: {
        props: { items: { description: "Stacked reading quantities." } },
      },
    }),
    [],
  );
});

test("resolves package aliases but summarizes external and excluded props", () => {
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
  });

  assert.ok(
    metadata.diagnostics.some(
      (diagnostic) => diagnostic.code === "controlled-state-exclusion",
    ),
  );
  assert.ok(
    metadata.diagnostics.some(
      (diagnostic) => diagnostic.code === "function-or-object-prop",
    ),
  );
  assert.ok(
    metadata.diagnostics.some(
      (diagnostic) => diagnostic.component === "ExternalControl",
    ),
  );
  const externalControl = metadata.components.find(
    (component) => component.name === "ExternalControl",
  );
  assert.deepEqual(
    externalControl?.props.map((prop) => prop.name),
    ["value"],
  );
  assert.deepEqual(externalControl?.passthrough, { sources: ["native"] });
});

test("applies and validates editorial annotations without masking missing props", () => {
  const annotations = {
    SimpleControl: {
      props: {
        size: {
          description: "An editorial description.",
          renderedAs: { kind: "attribute", name: "data-size" },
        },
      },
    },
  };
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
    annotations,
  });
  assert.equal(
    metadata.components
      .find((component) => component.name === "SimpleControl")
      ?.props.find((prop) => prop.name === "size")?.renderedAs?.name,
    "data-size",
  );
  assert.deepEqual(validateComponentApiAnnotations(metadata, annotations), []);
  assert.deepEqual(
    validateComponentApiAnnotations(metadata, {
      SimpleControl: { props: { missing: { description: "Nope." } } },
    }),
    [
      "Component API annotations reference SimpleControl.missing, which is not a generated public prop.",
    ],
  );
});

test("preserves ordered directional component relationships", () => {
  const relatedComponents = [
    {
      component: "Overlay",
      description: "Shows controls above other content.",
    },
    {
      component: "Collection",
      description: "Offers a collection of controls.",
    },
  ];
  const reverseRelationship = {
    component: "SimpleControl",
    description: "Offers a simpler control within the overlay.",
  };
  const annotations = {
    SimpleControl: { relatedComponents },
    Overlay: { relatedComponents: [reverseRelationship] },
  };
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
    annotations,
  });

  assert.deepEqual(validateComponentApiAnnotations(metadata, annotations), []);
  assert.deepEqual(
    metadata.components.find((component) => component.name === "SimpleControl")
      ?.relatedComponents,
    relatedComponents,
  );
  assert.deepEqual(
    metadata.components.find((component) => component.name === "Overlay")
      ?.relatedComponents,
    [reverseRelationship],
  );
  assert.equal(
    metadata.components.find((component) => component.name === "Collection")
      ?.relatedComponents,
    undefined,
  );
});

test("rejects invalid component relationships", () => {
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
  });
  const invalidRelationships = [
    null,
    {},
    "Overlay",
    [null],
    [[]],
    [{}],
    [{ component: "Overlay" }],
    [{ component: "Overlay", description: "  " }],
    [{ component: "Overlay", description: 1 }],
    [{ component: "  ", description: "A comparison." }],
    [{ component: "Missing", description: "A comparison." }],
    [{ component: "SimpleControl", description: "A comparison." }],
    [{ component: "Overlay", description: "A comparison.", url: "/overlay/" }],
    [
      { component: "Overlay", description: "One comparison." },
      { component: "Overlay", description: "Another comparison." },
    ],
  ];

  for (const relatedComponents of invalidRelationships) {
    assert.ok(
      validateComponentApiAnnotations(metadata, {
        SimpleControl: { relatedComponents },
      }).length > 0,
      `Expected invalid relationships: ${JSON.stringify(relatedComponents)}`,
    );
  }
  assert.deepEqual(
    validateComponentApiAnnotations(metadata, {
      SimpleControl: { relatedComponents: [] },
    }),
    [],
  );
});

test("rejects malformed and missing required editorial annotations", () => {
  const metadata = extractComponentApi({
    entryFile: path.join(fixturesDirectory, "index.ts"),
  });
  const errors = validateComponentApiAnnotations(metadata, {
    SimpleControl: {
      props: { size: { description: "Editorial detail.", unknown: true } },
      requirements: {
        props: { size: ["renderedAs"], missing: ["description"] },
      },
      unknown: true,
    },
  });
  assert.ok(
    errors.includes(
      "Component API annotations for SimpleControl use unknown field unknown.",
    ),
  );
  assert.ok(
    errors.includes(
      "Component API annotation SimpleControl.size uses unknown field unknown.",
    ),
  );
  assert.ok(
    errors.includes(
      "Component API annotation SimpleControl.size is missing required renderedAs.",
    ),
  );
  assert.ok(
    errors.includes(
      "Component API annotation requirements reference SimpleControl.missing, which is not a generated public prop.",
    ),
  );
});

test("normalizes generated type imports so metadata is checkout-independent", () => {
  const packageDirectory = path.resolve(fixturesDirectory, "../../../..");
  const metadata = extractComponentApi({
    entryFile: path.join(packageDirectory, "src/react/index.ts"),
    packageDirectory,
  });
  const serializedMetadata = JSON.stringify(metadata);
  assert.equal(serializedMetadata.includes(packageDirectory), false);
  assert.equal(serializedMetadata.includes("/node_modules/"), false);
});

test("records Close and RadioGroup Density props as local public props", () => {
  const packageDirectory = path.resolve(fixturesDirectory, "../../../..");
  const metadata = extractComponentApi({
    entryFile: path.join(packageDirectory, "src/react/index.ts"),
    packageDirectory,
  });

  assert.deepEqual(
    metadata.components
      .find((component) => component.name === "Close")
      ?.props.map((prop) => prop.name),
    [
      "appearance",
      "color",
      "emphasis",
      "hoverVisibility",
      "radius",
      "selected",
      "size",
    ],
  );
  assert.deepEqual(
    metadata.components
      .find((component) => component.name === "RadioGroup")
      ?.props.map((prop) => prop.name),
    [
      "emphasis",
      "errorMessage",
      "fieldOrientation",
      "hint",
      "items",
      "label",
      "size",
    ],
  );
});
