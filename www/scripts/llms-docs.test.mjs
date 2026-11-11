import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import llmsDocs, {
  componentDocs,
  convertComponentDoc,
  renderLlmsIndex,
} from "./llms-docs.mjs";

const site = new URL("https://densityui.com");

describe("component docs discovery", () => {
  it("selects only built entries and sorts by category and title", () => {
    const entries = [
      {
        id: "zebra",
        category: "Controls",
        status: "built",
        densityDocsUrl: "/docs/components/zebra/",
      },
      {
        id: "button",
        category: "Controls",
        status: "built",
        densityDocsUrl: "/docs/components/button/",
      },
      { id: "planned", category: "Other", status: "planned" },
    ];
    const docs = componentDocs(entries).map((entry) => ({
      ...entry,
      title: entry.id,
      description: "Example component",
    }));
    const output = renderLlmsIndex(site, {
      gettingStarted: [],
      components: docs,
      tools: [],
      advanced: [],
    });

    expect(output).toContain("## Components: Controls");
    expect(output.indexOf("[button]")).toBeLessThan(output.indexOf("[zebra]"));
    expect(output).not.toContain("planned");
    expect(output).toContain(
      "https://densityui.com/docs/components/button/index.md",
    );
  });

  it("identifies a built entry with an invalid docs path", () => {
    expect(() =>
      componentDocs([
        { id: "button", status: "built", densityDocsUrl: "/old-button/" },
      ]),
    ).toThrow(/button.*docs\/components\/button\/index\.html/);
  });

  it("fails the build with the component and path when rendered docs are missing", async () => {
    const { hooks } = llmsDocs();
    hooks["astro:config:done"]({ config: { site: site.href } });
    const dir = new URL("./missing-build/", import.meta.url);
    await expect(hooks["astro:build:done"]({ dir })).rejects.toThrow(
      /Cannot export docs for ([a-z-]+) from docs\/components\/\1\/index\.html/,
    );
  });
});

describe("component Markdown", () => {
  it("keeps code, hidden API tables and canonical links while removing interactive controls", () => {
    const prose = JSDOM.fragment(
      `<main data-prose-variant="docs">
        <h1>Button</h1>
        <div role="tablist">Tab controls</div>
        <div class="component-example-shell">Interactive preview</div>
        <div data-code-block><pre data-language="tsx"><code>&lt;Button&gt;Save&lt;/Button&gt;\n  &lt;Button /&gt;</code></pre><button>Copy code</button></div>
        <div id="component-api-panel" hidden><table><thead><tr><th>Prop</th><th>Type</th></tr></thead>
        <tbody><tr><td>size</td><td><code>"small" | "large"</code></td></tr></tbody></table></div>
        <h2>See also</h2><p><a href="../icon-button/#usage">Icon Button</a></p>
        <div id="component-related-panel" hidden>Duplicate related content</div>
      </main>`,
    ).firstElementChild;
    const markdown = convertComponentDoc(
      prose,
      new URL("/docs/components/button/", site),
    );

    expect(markdown).toContain("# Button");
    expect(markdown).toContain(
      "```tsx\n<Button>Save</Button>\n  <Button />\n```",
    );
    expect(markdown).toContain("## API");
    expect(markdown).toContain('| size | `"small" \\| "large"` |');
    expect(markdown).toContain(
      "[Icon Button](https://densityui.com/docs/components/icon-button/#usage)",
    );
    expect(markdown).toContain("https://densityui.com/docs/components/button/");
    expect(markdown).not.toMatch(
      /Tab controls|Interactive preview|Copy code|Duplicate related content/,
    );
  });

  it("reports when the rendered API is missing", () => {
    const prose = JSDOM.fragment(
      "<main><h1>Button</h1></main>",
    ).firstElementChild;
    expect(() =>
      convertComponentDoc(prose, new URL("/docs/components/button/", site)),
    ).toThrow("Missing rendered component API.");
  });
});
