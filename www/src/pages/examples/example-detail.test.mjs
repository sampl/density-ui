// cspell:ignore MSSS
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { examples, getExampleById, getExampleNeighbors } from "../../examples";

test("the example canvas contains the interactive preview and its complete caption", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const canvas = page.match(
    /<ExampleCanvas\b[^>]*>([\s\S]*?)<\/ExampleCanvas>/,
  )?.[1];

  expect(canvas).toMatch(
    /<InteractiveExampleWrapper\b[^>]*\binspectHref=[^>]*>\s*<ExampleRenderer\b[^>]*\bhydrate\b[\s\S]*?<\/InteractiveExampleWrapper>/,
  );
  expect(canvas).toContain('<p class="www-body">{example.explanation}</p>');
  expect(canvas).toContain("example.comparators");
  expect(canvas).toContain('example.id === "agriculture-planting"');
  expect(canvas).toContain('example.id === "mars-rover"');
  expect(page).not.toContain("Need design help?");
  expect(page).toMatch(
    /<Breadcrumb\b[\s\S]*?<h1\b[\s\S]*?<ExampleCanvas\b[^>]*>[\s\S]*?<\/ExampleCanvas>[\s\S]*?More examples/,
  );
});

test("the example canvas touches the padded title and follow-up sections", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");

  expect(page).toContain(
    '<Section as="div" width="wide" class="example-heading" showRules={false}>',
  );
  expect(page).toContain("<ExampleCanvas flush showRules={false}>");
  expect(page).toContain(
    '<Section as="div" width="wide" class="example-followup" showRules={false}>',
  );
  expect(page).toMatch(/\.example-heading\) \{\s*padding-block-end: 32px;/);
  expect(page).toMatch(/\.example-followup\) \{\s*padding-block-start: 56px;/);
  expect(page).not.toMatch(/\.more-examples\s*\{[^}]*margin-top:/);
});

test("detail and inspection previews start in the example's default appearance", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const inspection = readFileSync(
    new URL("./[id]/inspect.astro", import.meta.url),
    "utf8",
  );

  expect(page).toMatch(
    /<InteractiveExampleWrapper\b[^>]*\btheme=\{example\.defaultTheme\}/,
  );
  expect(inspection).toMatch(
    /data-preview-inspection-render\s+data-dn-theme=\{example\.defaultTheme\}/,
  );
});

test("the example toolbar links to a standalone preview in a new tab", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const wrapper = readFileSync(
    new URL(
      "../../components/InteractiveExampleWrapper.astro",
      import.meta.url,
    ),
    "utf8",
  );

  expect(page).toContain("standaloneHref={`/examples/${example.id}/preview/`}");
  const links = wrapper.match(
    /<a\b[^>]*href=\{standaloneHref\}[^>]*>[\s\S]*?<\/a>/g,
  );
  expect(links).toHaveLength(1);
  expect(links[0]).toContain('target="_blank"');
  expect(links[0]).toContain('role="menuitem"');
  expect(links[0]).toMatch(
    /<ExternalLink aria-hidden="true"[^>]*\/>\s*Open example in a new tab/,
  );
  expect(wrapper).toMatch(
    /<DropdownMenu[^>]*label="More preview actions"[^>]*>[\s\S]*data-dn-debug-toggle[\s\S]*data-preview-inspect[\s\S]*<Search[^>]*\/>\s*Zoom[\s\S]*data-example-standalone-link[\s\S]*<\/DropdownMenu>[\s\S]*<DropdownMenu label="Theme">/,
  );
});

test("standalone previews render only the interactive example in its default theme and opt out of indexing", () => {
  const page = readFileSync(
    new URL("./[id]/preview.astro", import.meta.url),
    "utf8",
  );

  expect(page).toContain('<meta name="robots" content="noindex" />');
  expect(page).toMatch(
    /<body\b[^>]*data-dn-theme=\{example\.defaultTheme\}[^>]*>\s*<ExampleRenderer id=\{example\.id\} hydrate \/>\s*<\/body>/,
  );
});

test("the shared example detail toolbar offers a Copy code link to Contact", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const wrapper = readFileSync(
    new URL(
      "../../components/InteractiveExampleWrapper.astro",
      import.meta.url,
    ),
    "utf8",
  );

  expect(page).toMatch(
    /<InteractiveExampleWrapper\b[^>]*\bcopyCodeHref="\/contact\/"/,
  );
  expect(wrapper).toMatch(
    /class="component-example-toolbar"[\s\S]*\{copyCodeHref && \(\s*<a\b[^>]*class="www-button\b[^"]*"[^>]*href=\{copyCodeHref\}[^>]*>\s*<Copy\b[^>]*aria-hidden="true"[^>]*\/>\s*<span>Copy code<\/span>/,
  );
});

test("the Mars rover detail renders the interactive example and credits the archive images", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const renderer = readFileSync(
    new URL("../../components/website/ExampleRenderer.astro", import.meta.url),
    "utf8",
  );

  expect(renderer).toMatch(
    /id === "mars-rover" &&\s*\(hydrate \? <MarsRoverExample client:load \/> : <MarsRoverExample \/>\)/,
  );
  const credits = page.match(
    /example\.id === "mars-rover" && \(([\s\S]*?)<\/p>/,
  )?.[1];
  expect(credits).toContain("NASA/JPL-Caltech");
  expect(credits).toContain("MSSS");
  expect(credits).toContain("JHU-APL");
  expect(credits?.match(/<a\b/g)).toHaveLength(5);
});

test("the Kanban board renderer supports both static and interactive previews", () => {
  const renderer = readFileSync(
    new URL("../../components/website/ExampleRenderer.astro", import.meta.url),
    "utf8",
  );

  expect(renderer).toMatch(
    /id === "kanban-board" &&\s*\(hydrate \? <KanbanBoardExample client:load \/> : <KanbanBoardExample \/>\)/,
  );
});

test("the document editor renderer supports static cards and interactive detail previews", () => {
  const renderer = readFileSync(
    new URL("../../components/website/ExampleRenderer.astro", import.meta.url),
    "utf8",
  );

  expect(renderer).toMatch(
    /id === "document-editor" &&\s*\(hydrate \? <DocumentEditorExample client:load \/> : <DocumentEditorExample \/>\)/,
  );
});

test("the Planting console detail hydrates the example and credits the rear camera image", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const renderer = readFileSync(
    new URL("../../components/website/ExampleRenderer.astro", import.meta.url),
    "utf8",
  );

  expect(renderer).toMatch(
    /id === "agriculture-planting" &&\s*\(hydrate \? <AgriculturePlantingExample client:load \/> : <AgriculturePlantingExample \/>\)/,
  );
  const credits = page.match(
    /example\.id === "agriculture-planting" && \(([\s\S]*?)<\/p>/,
  )?.[1];
  expect(credits).toContain(
    "The forward and side camera views use generated stills.",
  );
  expect(credits).toContain("Drilling Wheat");
  expect(credits).toContain("https://creativecommons.org/licenses/by-sa/2.0/");
});

test("the file browser renderer supports static cards and interactive detail previews", () => {
  const renderer = readFileSync(
    new URL("../../components/website/ExampleRenderer.astro", import.meta.url),
    "utf8",
  );
  expect(renderer).toMatch(
    /id === "file-browser" &&\s*\(hydrate \? <FileBrowserExample client:load \/> : <FileBrowserExample \/>\)/,
  );
});

test("Browser DevTools supports static cards and interactive detail previews", () => {
  const renderer = readFileSync(
    new URL("../../components/website/ExampleRenderer.astro", import.meta.url),
    "utf8",
  );
  expect(renderer).toMatch(
    /id === "browser-devtools" &&\s*\(hydrate \? <BrowserDevtoolsExample client:load \/> : <BrowserDevtoolsExample \/>\)/,
  );
  for (const privateId of ["employee-directory", "election-night"]) {
    expect(renderer).not.toContain(`id === "${privateId}"`);
  }
});

test.each([
  "content-dashboard-cms",
  "home-automation",
  "employee-directory",
  "election-night",
])(
  "private %s stays outside website detail, inspection, and standalone preview routes",
  (privateId) => {
    expect(getExampleById(privateId)).toBeUndefined();
    expect(examples.some(({ id }) => id === privateId)).toBe(false);
    for (const path of [
      "./[id].astro",
      "./[id]/inspect.astro",
      "./[id]/preview.astro",
    ]) {
      const page = readFileSync(new URL(path, import.meta.url), "utf8");
      expect(page).toMatch(/return examples\.map\(\(example\) =>/);
    }
  },
);

test("example pagination follows the public alphabetical catalog without wrapping", () => {
  const first = examples[0];
  const middleIndex = Math.floor(examples.length / 2);
  const middle = examples[middleIndex];
  const last = examples.at(-1);
  expect(getExampleNeighbors(first.id)).toEqual({
    previous: undefined,
    next: examples[1],
  });
  expect(getExampleNeighbors(middle.id)).toEqual({
    previous: examples[middleIndex - 1],
    next: examples[middleIndex + 1],
  });
  expect(getExampleNeighbors(last.id)).toEqual({
    previous: examples.at(-2),
    next: undefined,
  });
  for (const example of examples) {
    for (const neighbor of Object.values(getExampleNeighbors(example.id))) {
      if (neighbor) expect(neighbor.secret).not.toBe(true);
    }
  }
  expect(getExampleNeighbors("content-dashboard-cms")).toEqual({
    previous: undefined,
    next: undefined,
  });
});

test("shared docs pagination sits below all captions and above More examples", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  expect(page).toContain(
    'import DocsPagination from "@/components/docs/DocsPagination.astro"',
  );
  expect(page).toMatch(
    /example\.id === "mars-rover"[\s\S]*?<\/section>[\s\S]*?<DocsPagination\s+aria-label="Examples pagination"[\s\S]*?<\/ExampleCanvas>[\s\S]*?More examples/,
  );
  expect(page).toMatch(
    /previous=\{previous && \{[\s\S]*?href: `\/examples\/\$\{previous\.id\}\/`,[\s\S]*?title: previous\.title/,
  );
  expect(page).toMatch(
    /next=\{next && \{[\s\S]*?href: `\/examples\/\$\{next\.id\}\/`,[\s\S]*?title: next\.title/,
  );
  const pagination = readFileSync(
    new URL("../../components/docs/DocsPagination.astro", import.meta.url),
    "utf8",
  );
  expect(pagination).toContain('"aria-label": label = "Docs pagination"');
  expect(pagination).toContain("aria-label={label}");
});
