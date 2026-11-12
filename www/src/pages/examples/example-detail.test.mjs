// cspell:ignore MSSS
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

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
