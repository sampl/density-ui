import {
  densityAlignments,
  densityAppearances,
  densityBorderEdges,
  densityBorders,
  densityColors,
  densityDepths,
  densityEmphases,
  densityFlexModes,
  densityFontFamilies,
  densityGaps,
  densityJustifications,
  densityPaddings,
  densityLayouts,
  densityOrientations,
  densityRadii,
  densityShadows,
  densitySizes,
} from "density-ui/core";
import "./catalog.css";

// cspell:ignore labelledby

export const catalogSections = [
  { id: "clickable", title: "Clickable" },
  { id: "typable", title: "Typable" },
  { id: "sizes-states", title: "Size" },
  { id: "typography", title: "Typography" },
  { id: "surfaces", title: "Surfaces" },
  { id: "layout", title: "Layout" },
  { id: "inheritance", title: "Inheritance" },
  { id: "reveal", title: "Reveal" },
  { id: "native-html", title: "Native HTML" },
] as const;

type Attributes = Record<string, string | undefined>;
function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text = "",
  attributes: Attributes = {},
) {
  const node = document.createElement(tag);
  node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) {
    if (value !== undefined) node.setAttribute(name, value);
  }
  return node;
}
function control(
  kind: "clickable" | "typable",
  label: string,
  attributes: Attributes = {},
) {
  if (kind === "clickable")
    return element("button", label, {
      type: "button",
      "data-dn-clickable": "",
      class: "core-fixture-control",
      ...attributes,
    });
  return element("input", "", {
    type: "text",
    "aria-label": label,
    placeholder: label,
    "data-dn-typable": "",
    class: "core-fixture-control",
    ...attributes,
  });
}
function fixture(
  label: string,
  children: Node[],
  attributes: Attributes = {},
  className = "",
) {
  const item = element("div", "", { class: "core-fixture" });
  item.append(element("code", label, { class: "core-fixture-label" }));
  const sample = element("div", "", {
    class: `core-fixture-sample ${className}`,
    "data-dn-border": attributes["data-dn-layout"] ? "border" : undefined,
    ...attributes,
  });
  sample.append(...children);
  item.append(sample);
  return item;
}
function blocks() {
  return ["A", "B", "C"].map((text) =>
    element("span", text, {
      class: "core-fixture-block",
      "data-dn-depth": "-1",
      "data-dn-border": "border",
    }),
  );
}
function row(parent: HTMLElement, fixtures: HTMLElement[]) {
  // Consecutive fixture groups share a table to keep each subsection together.
  const previous = parent.lastElementChild;
  let body = previous?.querySelector<HTMLTableSectionElement>(
    ":scope > .core-comparison > tbody",
  );
  if (!body) {
    const heading =
      parent.querySelector(":scope > h2[id]:last-of-type") ??
      parent.querySelector(":scope > h1[id]")!;
    const table = element("table", "", {
      class: "core-matrix core-comparison",
      "aria-labelledby": [
        ...new Set([`${parent.id}-heading`, heading.id]),
      ].join(" "),
    });
    body = element("tbody");
    table.append(body);
    const scroller = element("div", "", { class: "core-matrix-scroll" });
    scroller.append(table);
    parent.append(scroller);
  }
  for (const item of fixtures) {
    const tr = element("tr");
    const label = element("th", "", { scope: "row" });
    label.append(item.querySelector(".core-fixture-label")!);
    const sample = element("td");
    sample.append(item);
    tr.append(label, sample);
    body.append(tr);
  }
}
function titlePair(orientation = "vertical") {
  const pair = element("div", "", {
    "data-dn-title-pair": "",
    "data-dn-orientation": orientation,
  });
  pair.append(
    element("strong", "Title", { "data-dn-title-pair-title": "" }),
    element("span", "Subtitle", { "data-dn-title-pair-subtitle": "" }),
  );
  return pair;
}

function subheading(title: string, detail: string, id: string) {
  const heading = element("h2", "", { id });
  heading.append(
    element("span", title, { class: "core-catalog-heading-title" }),
    document.createTextNode(" "),
    element("span", detail, { class: "core-catalog-heading-detail" }),
  );
  return heading;
}

function matrices(parent: HTMLElement, kind: "clickable" | "typable") {
  for (const matrixAppearance of kind === "typable"
    ? [undefined]
    : densityAppearances) {
    const headingId = `${kind}-${matrixAppearance ?? "appearance"}-heading`;
    parent.append(
      subheading(
        matrixAppearance ? `Appearance ${matrixAppearance}` : "Appearance",
        matrixAppearance
          ? `data-dn-appearance="${matrixAppearance}"`
          : "data-dn-appearance",
        headingId,
      ),
    );
    const table = element("table", "", {
      class: "core-matrix",
      "data-catalog-matrix": kind,
      "aria-labelledby": `${kind}-heading ${headingId}`,
    });
    const head = element("thead");
    const headings = element("tr");
    headings.append(element("th", "", { scope: "col" }));
    headings.append(
      ...densityEmphases.map((emphasis) =>
        element("th", emphasis, { scope: "col" }),
      ),
    );
    head.append(headings);
    const body = element("tbody");
    for (const value of kind === "typable"
      ? densityAppearances
      : [undefined, ...densityColors]) {
      const color = kind === "clickable" ? value : undefined;
      const appearance = kind === "typable" ? value! : matrixAppearance!;
      const tr = element("tr", "", {
        id: kind === "typable" ? `typable-${appearance}-heading` : undefined,
      });
      tr.append(
        element("th", kind === "typable" ? appearance : (color ?? "unset"), {
          scope: "row",
        }),
      );
      for (const emphasis of densityEmphases) {
        const td = element("td");
        td.append(
          control(
            kind,
            kind === "typable"
              ? `${emphasis} ${appearance}`
              : `${color ?? "unset"} ${emphasis} ${appearance}`,
            {
              "data-dn-appearance": appearance,
              "data-dn-emphasis": emphasis,
              "data-dn-color": color,
              "data-catalog-combination":
                kind === "typable"
                  ? `${kind}:${emphasis}:${appearance}`
                  : `${kind}:${color ?? "unset"}:${emphasis}:${appearance}`,
            },
          ),
        );
        tr.append(td);
      }
      body.append(tr);
    }
    table.append(head, body);
    const scroller = element("div", "", { class: "core-matrix-scroll" });
    scroller.append(table);
    parent.append(scroller);
  }
}

function sizes(parent: HTMLElement) {
  row(
    parent,
    densitySizes.map((size) =>
      fixture(
        `data-dn-size="${size}"`,
        [
          control("typable", size, { placeholder: "Search…" }),
          control("clickable", "Search"),
        ],
        {
          "data-dn-size": size,
          "data-dn-layout": "flex",
          "data-dn-orientation": "horizontal",
          "data-dn-align": "center",
          "data-dn-gap": "md",
          "data-dn-padding": "none",
          "data-dn-border": "none",
        },
        "core-fixture-size-pair",
      ),
    ),
  );
  parent.append(
    element("h2", "Padding lengths", {
      id: "size-padding-lengths-heading",
    }),
    element(
      "p",
      "Shared lengths follow the current size and theme padding factor. Local padding scales the inset separately.",
    ),
  );
  const paddingSample = (
    step: number,
    label: string,
    attributes: Attributes,
  ) => {
    const sample = fixture(label, blocks().slice(0, 1), {
      "data-dn-padding": "md",
      "data-dn-border": "border",
      ...attributes,
    });
    const inset = sample.querySelector<HTMLElement>(".core-fixture-sample")!;
    inset.style.padding = `calc(var(--dn-padding-${step}) * var(--dn-padding-scale))`;
    return { sample, inset };
  };
  row(
    parent,
    [1, 2, 3, 4, 5, 6, 7, 8].map(
      (step) =>
        paddingSample(step, `--dn-padding-${step}`, {
          "data-catalog-padding-step": String(step),
        }).sample,
    ),
  );
  parent.append(
    element("h2", "Theme padding factor", {
      id: "size-padding-factor-heading",
    }),
  );
  row(
    parent,
    [0.5, 1, 2].map((factor) => {
      const { sample, inset } = paddingSample(
        4,
        `--dn-padding-4 · factor ${factor}`,
        {
          "data-catalog-padding-factor": String(factor),
        },
      );
      inset.style.setProperty("--dn-padding-factor", String(factor));
      return sample;
    }),
  );
}

function clickableStates(parent: HTMLElement) {
  parent.append(
    subheading("States", "data-dn-clickable", "clickable-states-heading"),
  );
  row(parent, [
    fixture("unset emphasis / appearance", [control("clickable", "Clickable")]),
    ...[
      undefined,
      "data-selected",
      "data-pressed",
      "disabled",
      "data-disabled",
    ].map((state) =>
      fixture(state ?? ":hover / :focus-visible / :active", [
        control("clickable", state ?? "Interact", state ? { [state]: "" } : {}),
      ]),
    ),
    fixture("data-selected + data-pressed", [
      control("clickable", "Selected + pressed", {
        "data-selected": "",
        "data-pressed": "",
      }),
    ]),
  ]);
}

function typableStates(parent: HTMLElement) {
  parent.append(
    subheading("States", "data-dn-typable", "typable-states-heading"),
  );
  row(parent, [
    fixture("unset emphasis / appearance", [control("typable", "Typable")]),
  ]);
  const input = control("typable", "Prefilled", { value: "Prefilled" });
  const textarea = element("textarea", "Editable text", {
    "data-dn-typable": "",
    class: "core-fixture-control",
    "aria-label": "Native textarea",
    rows: "3",
  });
  row(parent, [
    fixture("value / placeholder / empty / disabled / data-disabled", [
      input,
      control("typable", "Placeholder"),
      control("typable", "Empty", { placeholder: "" }),
      control("typable", "Disabled", { disabled: "" }),
      control("typable", "data-disabled", { "data-disabled": "" }),
      textarea,
    ]),
  ]);
}

function applyDisabledSemantics(parent: HTMLElement) {
  // A custom disabled appearance still needs behavior enforced by its consumer.
  parent
    .querySelectorAll<HTMLButtonElement>("button[data-disabled]")
    .forEach((button) => {
      button.setAttribute("aria-disabled", "true");
    });
  parent
    .querySelectorAll<HTMLInputElement>("input[data-disabled]")
    .forEach((field) => {
      field.setAttribute("aria-disabled", "true");
      field.readOnly = true;
    });
}

function typography(parent: HTMLElement) {
  parent.append(
    subheading(
      "Font family",
      "data-dn-font-family",
      "typography-font-family-heading",
    ),
  );
  row(
    parent,
    densityFontFamilies.map((family) =>
      fixture(
        `data-dn-font-family="${family}"`,
        [element("span", "Density 0123456789")],
        { "data-dn-font-family": family },
      ),
    ),
  );
  parent.append(subheading("Size", "data-dn-size", "typography-size-heading"));
  row(
    parent,
    densitySizes.map((size) =>
      fixture(
        `data-dn-size="${size}"`,
        [element("span", "Density 0123456789")],
        {
          "data-dn-size": size,
        },
      ),
    ),
  );
  parent.append(
    subheading("Emphasis", "data-dn-emphasis", "typography-emphasis-heading"),
  );
  row(
    parent,
    densityEmphases.map((emphasis) =>
      fixture(
        `data-dn-emphasis="${emphasis}"`,
        [element("span", "Density 0123456789")],
        { "data-dn-emphasis": emphasis },
      ),
    ),
  );
  parent.append(
    subheading(
      "Title and subtitle",
      "data-dn-title-pair · data-dn-orientation",
      "typography-title-pair-heading",
    ),
  );
  const titleOnly = element("div", "", { "data-dn-title-pair": "" });
  titleOnly.append(
    element("strong", "Title only", { "data-dn-title-pair-title": "" }),
  );
  const subtitleOnly = element("div", "", { "data-dn-title-pair": "" });
  subtitleOnly.append(
    element("span", "Subtitle only", { "data-dn-title-pair-subtitle": "" }),
  );
  const titleOnlyFixture = fixture("Title only", [titleOnly]);
  titleOnlyFixture.id = "typography-title-only-heading";
  row(parent, [
    titleOnlyFixture,
    fixture("Subtitle only", [subtitleOnly]),
    ...densityOrientations.map((orientation) =>
      fixture(`data-dn-orientation="${orientation}"`, [titlePair(orientation)]),
    ),
  ]);
}

function surfaces(parent: HTMLElement) {
  parent.append(subheading("Depth", "data-dn-depth", "surfaces-depth-heading"));
  row(
    parent,
    densityDepths.map((depth) =>
      fixture(
        `data-dn-depth="${depth}"`,
        [
          element("div", String(depth), {
            "data-dn-depth": String(depth),
            "data-dn-border": "border",
            class: "core-fixture-surface",
          }),
        ],
        { "data-dn-depth": depth < 0 ? "0" : "-1" },
        "core-fixture-surface-backing",
      ),
    ),
  );
  for (const [attribute, values] of [
    [
      "border",
      [
        undefined,
        ...densityBorders,
        ...densityBorderEdges,
        "block-end inline-start",
      ],
    ],
    ["radius", densityRadii],
    ["shadow", densityShadows],
  ] as const) {
    parent.append(
      subheading(
        attribute[0].toUpperCase() + attribute.slice(1),
        `data-dn-${attribute}`,
        `surfaces-${attribute}-heading`,
      ),
    );
    row(
      parent,
      values.map((value) =>
        fixture(
          value === undefined
            ? "data-dn-border unset"
            : `data-dn-${attribute}="${value}"`,
          [element("span", value ?? "unset")],
          {
            // Border examples override the outline to preserve their exact edges.
            "data-dn-border": "border",
            [`data-dn-${attribute}`]: value,
            "data-dn-depth": "-1",
          },
          "core-fixture-surface",
        ),
      ),
    );
  }
  parent.append(
    subheading(
      "Nested depth",
      "data-dn-depth",
      "surfaces-nested-depth-heading",
    ),
  );
  const nested = element("div", "depth 1", {
    "data-dn-depth": "1",
    "data-dn-border": "border",
    class: "core-fixture-surface",
  });
  nested.append(
    element("div", "depth -1", {
      "data-dn-depth": "-1",
      "data-dn-border": "border",
      class: "core-fixture-surface",
    }),
  );
  row(parent, [
    fixture("data-dn-depth=" + '"-1" → "1" → "-1"', [nested], {
      "data-dn-depth": "-1",
      "data-dn-border": "border",
    }),
  ]);
}

function layouts(parent: HTMLElement) {
  parent.append(
    element("h2", "Layout and orientation", {
      id: "layout-orientation-heading",
    }),
  );
  row(
    parent,
    densityLayouts.flatMap((layout) =>
      densityOrientations.map((orientation) =>
        fixture(
          `data-dn-layout="${layout}" · data-dn-orientation="${orientation}"`,
          blocks(),
          { "data-dn-layout": layout, "data-dn-orientation": orientation },
          "core-fixture-layout",
        ),
      ),
    ),
  );
  parent.append(subheading("Wrap", "data-dn-wrap", "layout-wrap-heading"));
  row(
    parent,
    [false, true].map((wrap) =>
      fixture(
        `data-dn-wrap ${wrap ? "present" : "unset"}`,
        blocks(),
        {
          "data-dn-layout": "flex",
          "data-dn-orientation": "horizontal",
          "data-dn-wrap": wrap ? "" : undefined,
        },
        "core-fixture-wrap",
      ),
    ),
  );
  for (const [attribute, values] of [
    ["justify", densityJustifications],
    ["align", densityAlignments],
  ] as const) {
    parent.append(
      element("h2", attribute === "justify" ? "Justify" : "Align", {
        id: `layout-${attribute}-heading`,
      }),
    );
    row(
      parent,
      values.map((value) =>
        fixture(
          `data-dn-${attribute}="${value}"`,
          blocks(),
          {
            "data-dn-layout": "flex",
            "data-dn-orientation": "horizontal",
            [`data-dn-${attribute}`]: value,
          },
          `core-fixture-layout core-fixture-${attribute}`,
        ),
      ),
    );
  }
  parent.append(element("h2", "Gap", { id: "layout-gap-heading" }));
  row(
    parent,
    densityGaps.map((gap) =>
      fixture(`data-dn-gap="${gap}"`, blocks(), {
        "data-dn-layout": "flex",
        "data-dn-orientation": "horizontal",
        "data-dn-gap": gap,
      }),
    ),
  );
  parent.append(
    element("h2", "Padding", {
      id: "layout-padding-heading",
    }),
  );
  row(
    parent,
    [undefined, ...densityPaddings].map((padding) =>
      fixture(
        `data-dn-padding=${padding === undefined ? "unset" : `"${padding}"`}`,
        blocks(),
        {
          "data-dn-layout": "flex",
          "data-dn-orientation": "horizontal",
          "data-dn-padding": padding,
          "data-dn-border": "border",
        },
      ),
    ),
  );
  parent.append(element("h2", "Flex", { id: "layout-flex-heading" }));
  row(
    parent,
    densityOrientations.map((orientation) => {
      const items = densityFlexModes.map((mode) => {
        const item = element(
          "div",
          mode === "grow" ? "grow · longer content" : mode,
          {
            "data-dn-flex": mode,
            "data-dn-depth": "-1",
            "data-dn-border": "border",
            class: "core-fixture-flex-item",
          },
        );
        if (orientation === "vertical" && mode !== "fixed") {
          for (let index = 0; index < 8; index += 1)
            item.append(element("div", `${mode} ${index + 1}`));
        }
        return item;
      });
      return fixture(
        `data-dn-flex="fill / grow / fixed" · ${orientation}`,
        items,
        { "data-dn-layout": "flex", "data-dn-orientation": orientation },
        "core-fixture-flex",
      );
    }),
  );
}

function inheritance(parent: HTMLElement) {
  parent.append(subheading("Size", "data-dn-size", "inheritance-size-heading"));
  const sizeOverride = element("div", "", { "data-dn-size": "xs" });
  sizeOverride.append(control("clickable", "xs override"), titlePair());
  row(parent, [
    fixture(
      'data-dn-size="xl" → inherit / "xs"',
      [control("clickable", "xl inherited"), titlePair(), sizeOverride],
      { "data-dn-size": "xl" },
    ),
  ]);
  parent.append(
    subheading("Emphasis", "data-dn-emphasis", "inheritance-emphasis-heading"),
  );
  const emphasisOverride = element("div", "", {
    "data-dn-emphasis": "primary",
  });
  emphasisOverride.append(
    control("clickable", "primary override"),
    control("typable", "primary override"),
  );
  row(parent, [
    fixture(
      'data-dn-emphasis="tertiary" → inherit / "primary"',
      [
        titlePair(),
        control("clickable", "tertiary inherited"),
        control("typable", "tertiary inherited"),
        emphasisOverride,
      ],
      { "data-dn-emphasis": "tertiary" },
    ),
  ]);
  parent.append(
    subheading("Color", "data-dn-color", "inheritance-color-heading"),
  );
  row(parent, [
    fixture(
      'data-dn-color="warning" → inherit / "success"',
      [
        control("clickable", "warning inherited"),
        control("clickable", "success override", {
          "data-dn-color": "success",
        }),
      ],
      { "data-dn-color": "warning" },
    ),
  ]);
  parent.append(
    subheading(
      "Appearance (local only)",
      "data-dn-appearance",
      "inheritance-appearance-heading",
    ),
  );
  row(parent, [
    fixture(
      'data-dn-appearance="outline" → local only',
      [
        control("clickable", "filled default"),
        control("clickable", "outline local", {
          "data-dn-appearance": "outline",
        }),
      ],
      { "data-dn-appearance": "outline" },
    ),
  ]);
  parent.append(
    subheading(
      "Theme and depth",
      "data-dn-theme · data-dn-depth",
      "inheritance-theme-heading",
    ),
  );
  const transparent = element("div", "", {
    "data-dn-theme": "density-modern-dark",
    class: "core-fixture-surface",
  });
  transparent.append(titlePair(), control("clickable", "Nested theme"));
  const painted = element("div", "", {
    "data-dn-theme": "density-modern-dark",
    "data-dn-depth": "0",
    class: "core-fixture-surface",
  });
  painted.append(titlePair(), control("clickable", "Nested depth"));
  row(parent, [
    fixture(
      'data-dn-theme="density-modern-light" → "density-modern-dark" · depth unset / 0',
      [transparent, painted],
      {
        "data-dn-theme": "density-modern-light",
        "data-dn-depth": "0",
        "data-dn-emphasis": "secondary",
      },
    ),
  ]);
}

function reveal(parent: HTMLElement) {
  row(
    parent,
    [undefined, "reserve"].map((layout) => {
      const always = control("clickable", "always", {
        "data-dn-reveal-target": "always",
      });
      const resting = control("clickable", "not-hover", {
        "data-dn-reveal-target": "not-hover",
      });
      const action = control("clickable", "hover / focus", {
        "data-dn-reveal-target": "hover",
        "data-dn-reveal-layout": layout,
      });
      return fixture(
        `data-dn-reveal · data-dn-reveal-layout=${layout ?? "unset"}`,
        [always, resting, action],
        {
          "data-dn-reveal": "",
          "data-dn-layout": "flex",
          "data-dn-orientation": "horizontal",
          "data-dn-border": "border",
        },
      );
    }),
  );
}

function nativeHtml(parent: HTMLElement) {
  const link = element("a", "Native link", { href: "#native-html" });
  row(parent, [
    fixture('a · data-dn-depth="-1" · data-dn-emphasis="secondary"', [link], {
      "data-dn-depth": "-1",
      "data-dn-emphasis": "secondary",
    }),
  ]);
  const iconButton = control("clickable", "");
  iconButton.setAttribute("aria-label", "Inline SVG clickable");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M3 8h10M8 3v10");
  path.setAttribute("stroke", "currentColor");
  svg.append(path);
  iconButton.append(svg, document.createTextNode(" Inline SVG"));
  row(parent, [fixture("data-dn-clickable > svg", [iconButton])]);
  row(parent, [
    fixture("modern-normalize · native elements", [
      element("h3", "Heading"),
      element("p", "Paragraph"),
      element("button", "Button", { type: "button" }),
      element("input", "", {
        "aria-label": "Normalized input",
        placeholder: "Input",
      }),
      element("textarea", "", {
        "aria-label": "Normalized textarea",
        placeholder: "Textarea",
        rows: "2",
      }),
    ]),
  ]);
}

export function mountCoreCatalog(host: HTMLElement): () => void {
  const fragment = document.createDocumentFragment();
  const builders: Record<string, (section: HTMLElement) => void> = {
    clickable: (section) => {
      matrices(section, "clickable");
      clickableStates(section);
    },
    typable: (section) => {
      matrices(section, "typable");
      typableStates(section);
    },
    "sizes-states": sizes,
    typography,
    surfaces,
    layout: layouts,
    inheritance,
    reveal,
    "native-html": nativeHtml,
  };
  for (const { id, title } of catalogSections) {
    const section = element("section", "", {
      id,
      class: "core-catalog-section",
      "aria-labelledby": `${id}-heading`,
    });
    section.append(element("h1", title, { id: `${id}-heading` }));
    builders[id](section);
    applyDisabledSemantics(section);
    fragment.append(section);
  }
  const nodes = Array.from(fragment.childNodes);
  host.append(fragment);
  return () =>
    nodes.forEach((node) => node.parentNode === host && host.removeChild(node));
}
