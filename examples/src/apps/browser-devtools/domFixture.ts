type Declaration = readonly [property: string, value: string];

export type BoxDimensions = {
  width: number;
  height: number;
  margin?: number;
  border?: number;
  padding?: number;
};

export type InspectedElement = {
  id: string;
  markup: string;
  selector: string;
  source: string;
  declarations: readonly Declaration[];
  box: BoxDimensions;
  children?: InspectedElement[];
};

function element(
  id: string,
  markup: string,
  selector: string,
  source: string,
  box: BoxDimensions,
  declarations: readonly Declaration[],
  children?: InspectedElement[],
): InspectedElement {
  return { id, markup, selector, source, box, declarations, children };
}

const productCard = element(
  "product-card",
  '<article class="product-card">',
  ".product-card",
  "catalog.css:84",
  { width: 288, height: 364, margin: 0, border: 1, padding: 16 },
  [
    ["display", "grid"],
    ["gap", "12px"],
    ["padding", "16px"],
    ["border", "1px solid var(--border)"],
    ["border-radius", "8px"],
  ],
  [
    element(
      "product-image",
      '<img class="product-image" />',
      ".product-image",
      "catalog.css:99",
      { width: 288, height: 216 },
      [
        ["width", "100%"],
        ["aspect-ratio", "4 / 3"],
        ["object-fit", "cover"],
        ["border-radius", "4px"],
      ],
    ),
    element(
      "product-name",
      '<h2 class="product-name">Field notebook</h2>',
      ".product-name",
      "catalog.css:107",
      { width: 288, height: 24 },
      [
        ["font-size", "18px"],
        ["line-height", "24px"],
        ["font-weight", "600"],
      ],
    ),
    element(
      "product-description",
      '<p class="product-description">Dot grid · A5</p>',
      ".product-description",
      "catalog.css:113",
      { width: 288, height: 20 },
      [
        ["font-size", "14px"],
        ["line-height", "20px"],
        ["color", "var(--text-muted)"],
      ],
    ),
    element(
      "product-button",
      '<button class="add-to-cart">Add to bag</button>',
      ".add-to-cart",
      "catalog.css:121",
      { width: 264, height: 20, padding: 12 },
      [
        ["appearance", "none"],
        ["padding", "12px"],
        ["border-radius", "4px"],
        ["cursor", "pointer"],
      ],
    ),
  ],
);

const productList = element(
  "product-list",
  '<section class="product-grid">',
  ".product-grid",
  "catalog.css:73",
  { width: 1000, height: 398 },
  [
    ["display", "grid"],
    ["grid-template-columns", "repeat(3, 1fr)"],
    ["gap", "17px"],
  ],
  [
    productCard,
    element(
      "product-card-2",
      '<article class="product-card" data-id="pen">',
      productCard.selector,
      productCard.source,
      productCard.box,
      productCard.declarations,
    ),
    element(
      "product-card-3",
      '<article class="product-card" data-id="folio">',
      productCard.selector,
      productCard.source,
      productCard.box,
      productCard.declarations,
    ),
  ],
);

const main = element(
  "main",
  '<main id="catalog">',
  "#catalog",
  "catalog.css:42",
  { width: 1000, height: 614, padding: 24 },
  [
    ["max-width", "1048px"],
    ["margin-inline", "auto"],
    ["padding", "24px"],
  ],
  [
    element(
      "breadcrumb",
      '<nav aria-label="Breadcrumb">',
      "nav[aria-label]",
      "catalog.css:50",
      { width: 1000, height: 20 },
      [
        ["display", "flex"],
        ["gap", "8px"],
        ["font-size", "14px"],
      ],
    ),
    element(
      "heading",
      "<h1>Stationery</h1>",
      "h1",
      "catalog.css:57",
      { width: 1000, height: 40, margin: 16 },
      [
        ["font-size", "32px"],
        ["line-height", "40px"],
        ["font-weight", "600"],
      ],
    ),
    productList,
  ],
);

export const documentElements: InspectedElement[] = [
  element(
    "html",
    '<html lang="en">',
    "html",
    "base.css:1",
    { width: 1280, height: 900 },
    [["font-family", "system-ui, sans-serif"]],
    [
      element(
        "head",
        "<head>",
        "head",
        "user agent stylesheet",
        { width: 0, height: 0 },
        [["display", "none"]],
        [
          element(
            "meta",
            '<meta charset="utf-8" />',
            "meta",
            "user agent stylesheet",
            { width: 0, height: 0 },
            [["display", "none"]],
          ),
          element(
            "title",
            "<title>Northstar Supply</title>",
            "title",
            "user agent stylesheet",
            { width: 0, height: 0 },
            [["display", "none"]],
          ),
          element(
            "stylesheet",
            '<link rel="stylesheet" href="/catalog.css" />',
            "link",
            "user agent stylesheet",
            { width: 0, height: 0 },
            [["display", "none"]],
          ),
        ],
      ),
      element(
        "body",
        "<body>",
        "body",
        "base.css:12",
        { width: 1280, height: 900 },
        [
          ["margin", "0"],
          ["min-height", "100vh"],
        ],
        [
          element(
            "header",
            '<header class="site-header">',
            ".site-header",
            "catalog.css:14",
            { width: 1232, height: 48, padding: 24 },
            [
              ["display", "flex"],
              ["align-items", "center"],
              ["justify-content", "space-between"],
            ],
            [
              element(
                "logo",
                '<a class="wordmark" href="/">Northstar Supply</a>',
                ".wordmark",
                "catalog.css:20",
                { width: 176, height: 24 },
                [
                  ["font-weight", "600"],
                  ["text-decoration", "none"],
                ],
              ),
              element(
                "header-nav",
                '<nav class="site-navigation">',
                ".site-navigation",
                "catalog.css:26",
                { width: 240, height: 32 },
                [
                  ["display", "flex"],
                  ["gap", "16px"],
                ],
              ),
            ],
          ),
          main,
          element(
            "footer",
            '<footer class="site-footer">',
            ".site-footer",
            "catalog.css:140",
            { width: 1232, height: 40, padding: 24 },
            [
              ["display", "flex"],
              ["border-top", "1px solid var(--border)"],
            ],
          ),
          element(
            "script",
            '<script type="module" src="/catalog.js">',
            "script",
            "user agent stylesheet",
            { width: 0, height: 0 },
            [["display", "none"]],
          ),
        ],
      ),
    ],
  ),
];

export const initialElement = productCard;
export const initialExpandedIds = [
  "html",
  "body",
  "main",
  "product-list",
  "product-card",
];

function indexElements(
  elements: InspectedElement[],
): Map<string, InspectedElement> {
  return new Map(
    elements.flatMap((node) => [
      [node.id, node] as const,
      ...indexElements(node.children ?? []),
    ]),
  );
}

export const elementsById = indexElements(documentElements);

export function getElementPath(
  id: string,
  nodes = documentElements,
): InspectedElement[] {
  for (const node of nodes) {
    if (node.id === id) return [node];
    const childPath = getElementPath(id, node.children ?? []);
    if (childPath.length > 0) return [node, ...childPath];
  }
  return [];
}

export function filterDocumentElements(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  function filterNodes(nodes: InspectedElement[]): InspectedElement[] {
    return nodes.flatMap((node) => {
      const children = filterNodes(node.children ?? []);
      return node.markup.toLowerCase().includes(normalizedQuery) ||
        children.length > 0
        ? [{ ...node, children }]
        : [];
    });
  }

  const nodes = filterNodes(documentElements);
  const expandedIds = [...indexElements(nodes).values()]
    .filter((node) => node.children?.length)
    .map((node) => node.id);

  return { nodes, expandedIds };
}
