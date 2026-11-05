// cspell:ignore labelledby
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { expect, test } from "vitest";

const source = readFileSync(
  new URL("./DocsTabs.astro", import.meta.url),
  "utf8",
);
const script = source.match(/<script>([\s\S]*?)<\/script>/)?.[1];

function tabsFixture(count: number, nestedDemo = false) {
  const panels = Array.from({ length: count }, (_, index) => ({
    hidden: index !== 0,
  }));
  const buttons = Array.from({ length: count }, (_, index) => ({
    selected: String(index === 0),
    tabIndex: index === 0 ? 0 : -1,
    focused: false,
    listeners: {} as Record<string, (event: unknown) => void>,
    setAttribute(name: string, value: string) {
      if (name === "aria-selected") this.selected = value;
    },
    addEventListener(name: string, callback: (event: unknown) => void) {
      this.listeners[name] = callback;
    },
    focus() {
      this.focused = true;
    },
  }));
  const root = {
    querySelectorAll(selector: string) {
      if (selector === ':scope > [role="tablist"] > [role="tab"]')
        return buttons;
      if (selector === ':scope > [role="tabpanel"]') return panels;
      if (selector === '[role="tab"]')
        return nestedDemo ? [...buttons, {}] : buttons;
      if (selector === '[role="tabpanel"]')
        return nestedDemo ? [panels[0], {}, ...panels.slice(1)] : panels;
      throw new Error(`Unexpected selector: ${selector}`);
    },
  };
  if (!script)
    throw new Error("DocsTabs must initialize its tab interactions.");
  runInNewContext(ts.transpileModule(script, {}).outputText, {
    document: { querySelectorAll: () => [root] },
  });
  return { buttons, panels };
}

test("Related tab and panel are conditional and labelled", () => {
  expect(source).toMatch(
    /relatedComponents\.length > 0 &&[\s\S]*aria-controls=\{relatedPanelId\}[\s\S]*aria-selected="false"[\s\S]*id="component-related-tab"[\s\S]*role="tab"[\s\S]*Related/,
  );
  expect(source).toMatch(
    /relatedComponents\.length > 0 &&[\s\S]*aria-labelledby="component-related-tab"[\s\S]*hidden[\s\S]*id=\{relatedPanelId\}[\s\S]*role="tabpanel"/,
  );
});

test("See also bullets follow all Docs content while Related uses catalog previews", () => {
  const documentationPanel = source
    .split("id={documentationPanelId}")[1]
    .split('aria-labelledby="component-api-tab"')[0];
  const relatedPanel = source
    .split("id={relatedPanelId}")[1]
    .split("<script>")[0];
  expect(documentationPanel).toMatch(
    /<slot name="documentation"\s*\/>[\s\S]*relatedComponents\.length > 0 &&[\s\S]*<h2[^>]*>See also<\/h2>[\s\S]*<ul>/,
  );
  expect(documentationPanel).toMatch(
    /<a href=\{component\.href\}>\{component\.name\}<\/a>/,
  );
  expect(documentationPanel).toContain("{component.description}");
  expect(relatedPanel).toContain(
    "<ComponentGrid relatedComponents={relatedComponents} />",
  );
  expect(relatedPanel).not.toMatch(/<ul>|<h[1-6]\b/);
});

test.each([2, 3])(
  "keeps Docs as the initial selection with %i tabs",
  (count) => {
    const { buttons, panels } = tabsFixture(count);
    expect(buttons.map((button) => button.selected)).toEqual(
      buttons.map((_, index) => String(index === 0)),
    );
    expect(panels.map((panel) => panel.hidden)).toEqual(
      panels.map((_, index) => index !== 0),
    );
  },
);

test.each([2, 3])("clicking tabs selects exactly one of %i panels", (count) => {
  const { buttons, panels } = tabsFixture(count);
  buttons[count - 1].listeners.click({});
  expect(buttons.map((button) => button.selected)).toEqual(
    buttons.map((_, index) => String(index === count - 1)),
  );
  expect(buttons.map((button) => button.tabIndex)).toEqual(
    buttons.map((_, index) => (index === count - 1 ? 0 : -1)),
  );
  expect(panels.map((panel) => panel.hidden)).toEqual(
    panels.map((_, index) => index !== count - 1),
  );
});

test.each([2, 3])(
  "keyboard navigation wraps and supports Home and End across %i tabs",
  (count) => {
    const { buttons, panels } = tabsFixture(count);
    for (const [start, key, target] of [
      [0, "ArrowLeft", count - 1],
      [count - 1, "ArrowRight", 0],
      [0, "End", count - 1],
      [count - 1, "Home", 0],
    ] as const) {
      let prevented = false;
      buttons[start].listeners.keydown({
        key,
        preventDefault: () => {
          prevented = true;
        },
      });
      expect(prevented).toBe(true);
      expect(buttons[target].focused).toBe(true);
      expect(buttons[target].selected).toBe("true");
      expect(panels[target].hidden).toBe(false);
      expect(
        buttons.filter((button) => button.selected === "true"),
      ).toHaveLength(1);
    }
  },
);

test("documentation tab behavior excludes tabs and panels inside live demos", () => {
  const { buttons, panels } = tabsFixture(3, true);
  buttons[2].listeners.click({});
  expect(buttons.map((button) => button.selected)).toEqual([
    "false",
    "false",
    "true",
  ]);
  expect(panels.map((panel) => panel.hidden)).toEqual([true, true, false]);
});
