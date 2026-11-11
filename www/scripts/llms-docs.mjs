import { readFile, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import TurndownService from "turndown";
import { tables } from "turndown-plugin-gfm";

const gettingStartedRoutes = [
  "/docs/introduction/installation/",
  "/docs/introduction/key-concepts/",
  "/docs/introduction/configuration/",
  "/docs/introduction/whats-in-the-box/",
];
const toolRoutes = [
  "/docs/tools/agents/",
  "/docs/tools/agent-skills/",
  "/docs/tools/code-checks/",
  "/docs/tools/code-review/",
  "/docs/tools/debugger/",
];
const compareText = new Intl.Collator("en", { sensitivity: "base" }).compare;

export function componentDocs(entries) {
  const seen = new Set();
  return entries
    .filter((entry) => entry.status === "built")
    .map((entry) => {
      const route = `/docs/components/${entry.id}/`;
      if (
        entry.densityDocsUrl !== route ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) ||
        seen.has(route)
      ) {
        throw new Error(
          `Invalid docs route for ${entry.id}. Expected ${route.slice(1)}index.html.`,
        );
      }
      seen.add(route);
      return { id: entry.id, category: entry.category, route };
    });
}

function indexLink(site, { title, description, route }, suffix = "") {
  const label = title.replace(/[\\[\]]/g, "\\$&");
  const note = description.replace(/\s+/g, " ").trim();
  return `- [${label}](${new URL(route + suffix, site)})${note ? `: ${note}` : ""}`;
}

export function renderLlmsIndex(
  site,
  { gettingStarted, components, tools, advanced },
) {
  const sections = [
    "# Density UI",
    "> Density UI is a React component library for building dense, desktop-style web applications.",
    "Start with Installation and Key concepts. The component references include usage examples, props, and related components.",
  ];
  function addSection(title, pages, suffix) {
    if (pages.length)
      sections.push(
        `## ${title}\n\n${pages.map((page) => indexLink(site, page, suffix)).join("\n")}`,
      );
  }

  addSection("Getting started", gettingStarted);
  const categories = new Map();
  for (const component of components) {
    if (!categories.has(component.category))
      categories.set(component.category, []);
    categories.get(component.category).push(component);
  }
  for (const category of [...categories.keys()].sort(compareText)) {
    const pages = categories
      .get(category)
      .sort((a, b) => compareText(a.title, b.title) || compareText(a.id, b.id));
    addSection(`Components: ${category}`, pages, "index.md");
  }
  addSection("Tools", tools);
  addSection("Advanced", advanced);
  addSection("Optional", [
    {
      title: "Example gallery",
      description: "Explore Density UI in full application layouts.",
      route: "/examples/",
    },
  ]);
  return `${sections.join("\n\n")}\n`;
}

const converter = new TurndownService({
  headingStyle: "atx",
  bulletListMarker: "-",
});
converter.use(tables);
converter.addRule("escapedTableCell", {
  filter: ["th", "td"],
  replacement(content, node) {
    // GFM needs escaped pipes even inside inline code, such as prop type unions.
    const text = content
      .trim()
      .replace(/(?<!\\)\|/g, "\\|")
      .replace(/\s*\n\s*/g, "<br>");
    return `${node.previousElementSibling ? "" : "|"} ${text} |`;
  },
});
converter.addRule("codeFence", {
  filter: (node) =>
    node.nodeName === "PRE" && node.firstElementChild?.nodeName === "CODE",
  replacement(_content, node) {
    const code = node.firstElementChild.textContent;
    const longestRun = Math.max(
      2,
      ...(code.match(/`+/g) ?? []).map((run) => run.length),
    );
    const fence = "`".repeat(longestRun + 1);
    const language = node.dataset.language ?? "";
    return `\n\n${fence}${language}\n${code}${code.endsWith("\n") ? "" : "\n"}${fence}\n\n`;
  },
});

export function convertComponentDoc(prose, canonicalUrl) {
  for (const node of prose.querySelectorAll(
    '[role="tablist"], .component-example-shell, button, script, style, svg, astro-island',
  ))
    node.remove();

  // The documentation tab already lists the same links in See also.
  prose.querySelector("#component-related-panel")?.remove();

  const apiPanel = prose.querySelector("#component-api-panel");
  if (!apiPanel?.textContent.trim())
    throw new Error("Missing rendered component API.");
  const heading = prose.ownerDocument.createElement("h2");
  heading.textContent = "API";
  apiPanel.prepend(heading);

  for (const node of prose.querySelectorAll("a[href], img[src]")) {
    const attribute = node.matches("a") ? "href" : "src";
    node.setAttribute(
      attribute,
      new URL(node.getAttribute(attribute), canonicalUrl).href,
    );
  }

  return `${converter.turndown(prose)}\n\n[View this page on Density UI](${canonicalUrl})\n`;
}

async function readDocsPage(dir, route, label = route) {
  const path = `${route.slice(1)}index.html`;
  try {
    const html = await readFile(new URL(path, dir), "utf8");
    const prose = JSDOM.fragment(html).querySelector(
      '[data-prose-variant="docs"]',
    );
    const title = prose?.dataset.docsTitle;
    const description = prose?.dataset.docsDescription;
    if (!title?.trim() || !description?.trim() || !prose.querySelector("h1")) {
      throw new Error("Missing rendered docs title, description, or content.");
    }
    return {
      prose,
      route,
      title,
      description,
      comingSoon: prose.hasAttribute("data-docs-coming-soon"),
    };
  } catch (cause) {
    throw new Error(
      `Cannot export docs for ${label} from ${path}. ${cause.message}`,
      { cause },
    );
  }
}

export default function llmsDocs() {
  let site;
  return {
    name: "density-llms-docs",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = config.site;
      },
      "astro:build:done": async ({ dir, logger }) => {
        const indexUrl = new URL(
          "../src/data/componentIndex.json",
          import.meta.url,
        );
        const index = JSON.parse(await readFile(indexUrl, "utf8"));
        const components = [];
        for (const { id, category, route } of componentDocs(index)) {
          const { prose, title, description, comingSoon } = await readDocsPage(
            dir,
            route,
            id,
          );
          if (comingSoon) continue;
          const canonicalUrl = new URL(route, site);
          try {
            const markdown = convertComponentDoc(prose, canonicalUrl);
            await writeFile(
              new URL(`${route.slice(1)}index.md`, dir),
              markdown,
            );
          } catch (cause) {
            throw new Error(
              `Cannot convert ${id} from ${route.slice(1)}index.html. ${cause.message}`,
              { cause },
            );
          }
          components.push({ id, category, route, title, description });
        }

        async function readPublishedDocs(routes) {
          const pages = await Promise.all(
            routes.map((route) => readDocsPage(dir, route)),
          );
          return pages.filter((page) => !page.comingSoon);
        }
        const [gettingStarted, tools, advanced] = await Promise.all([
          readPublishedDocs(gettingStartedRoutes),
          readPublishedDocs(toolRoutes),
          readPublishedDocs(["/docs/advanced/"]),
        ]);
        const text = renderLlmsIndex(site, {
          gettingStarted,
          components,
          tools,
          advanced,
        });
        await writeFile(new URL("llms.txt", dir), text);
        logger.info(
          `Generated llms.txt and ${components.length} component Markdown references.`,
        );
      },
    },
  };
}
