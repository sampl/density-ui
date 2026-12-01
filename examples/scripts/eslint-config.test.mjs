import assert from "node:assert/strict";
import { test } from "vitest";

import { ESLint } from "eslint";
import densityBaseUi from "density-ui/eslint/react";
import densityTokens from "density-ui/eslint/core";
import densityExamples from "../eslint-density-examples.mjs";
import examplesConfig from "../eslint.config.js";

async function lintExampleCode(code, filePath = "src/Example.tsx") {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: examplesConfig,
  });
  const [result] = await eslint.lintText(code, {
    filePath,
  });

  return result.messages;
}

test("loads public Density lint plugins", () => {
  const examplesLintConfig = examplesConfig.find(
    (config) => config.plugins?.["examples"],
  );

  assert.equal(examplesLintConfig.plugins.density, densityTokens);
  assert.equal(examplesLintConfig.plugins["density-react"], densityBaseUi);
  assert.equal(examplesLintConfig.plugins["examples"], densityExamples);
});

test("warns about custom style objects and raw style props", async () => {
  const messages = await lintExampleCode(`
    const styles = { shell: { display: "grid" } };
    export function Example() {
      return <View style={styles.shell} />;
    }
  `);
  const ruleIds = messages.map((message) => message.ruleId);

  assert.equal(
    ruleIds.filter((ruleId) => ruleId === "examples/no-raw-styles").length,
    2,
  );
});

test("warns about layout HTML elements but not semantic content", async () => {
  const messages = await lintExampleCode(`
    export function Example() {
      return <div><section /><p>Copy</p><table><tbody><tr><td>Cell</td></tr></tbody></table></div>;
    }
  `);
  const ruleIds = messages.map((message) => message.ruleId);

  assert.equal(
    ruleIds.filter((ruleId) => ruleId === "examples/no-layout-html-elements")
      .length,
    2,
  );
});

test.each(["js", "jsx", "mjs", "cjs", "ts", "tsx", "mts", "cts"])(
  "warns about custom styles in %s app helpers",
  async (extension) => {
    const messages = await lintExampleCode(
      "export const markerStyles = { left: 0 };",
      `src/apps/helpers/geometry.${extension}`,
    );

    assert.equal(
      messages.filter(({ ruleId }) => ruleId === "examples/no-raw-styles")
        .length,
      1,
    );
  },
);

test("detects embedded style forms without warning on helper logic", async () => {
  const messages = await lintExampleCode(
    `
      import type { CSSProperties } from "react";
      const bounds: CSSProperties = { left: 0 };
      export function MapLabel({ element }: { element: HTMLElement }) {
        const range = { start: 0, end: 20 };
        element.style.left = \`\${range.start}px\`;
        return <Tree rowStyle={bounds} tabStyle="button" />;
      }
    `,
    "src/apps/helpers/MapLabel.tsx",
  );

  assert.equal(
    messages.filter(({ ruleId }) => ruleId === "examples/no-raw-styles").length,
    3,
  );
});

test("requires a reason and line scope for custom style suppressions", async () => {
  const messages = await lintExampleCode(`
    // eslint-disable-next-line examples/no-raw-styles -- the map anchor follows the projected coordinates
    export const markerStyle = { left: 0 };
    // eslint-disable-next-line examples/no-raw-styles
    export const panelStyle = { width: 100 };
    /* eslint-disable examples/no-raw-styles -- custom layout */
    export const tableStyle = { display: "grid" };
  `);

  assert.equal(
    messages.filter(
      ({ ruleId }) => ruleId === "examples/describe-style-suppression",
    ).length,
    2,
  );
  assert.equal(
    messages.filter(({ ruleId }) => ruleId === "examples/no-raw-styles").length,
    0,
  );
});

test("warns about DOM style method calls and embedded JSX styles", async () => {
  const messages = await lintExampleCode(`
    export function Example({ element }) {
      element.style.setProperty("--pane-size", "20px");
      element["style"]["setProperty"]("width", "20px");
      return <style>{".panel { display: grid; }"}</style>;
    }
  `);

  assert.equal(
    messages.filter(({ ruleId }) => ruleId === "examples/no-raw-styles").length,
    3,
  );
});

test("does not report style reads, unrelated methods, or Style components", async () => {
  const messages = await lintExampleCode(`
    export function Example({ element, store }) {
      const width = element.style.getPropertyValue("width");
      store.setProperty("width", width);
      return <Style>{width}</Style>;
    }
  `);

  assert.equal(
    messages.filter(({ ruleId }) => ruleId === "examples/no-raw-styles").length,
    0,
  );
});

test("warns when Base UI components use uncontrolled props", async () => {
  const messages = await lintExampleCode(`
    interface Props {
      defaultOpen?: boolean;
    }
  `);

  assert(
    messages.some(
      (message) =>
        message.ruleId === "density-react/no-uncontrolled-component-props",
    ),
  );
});
