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
      return <Panel style={styles.shell} />;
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

test("does not apply example layout rules to the development browser", async () => {
  const messages = await lintExampleCode(
    `
      const styles = { shell: { display: "grid" } };
      export function DevelopmentBrowser() {
        return <main style={styles.shell}><aside /></main>;
      }
    `,
    "src/dev.tsx",
  );

  assert.equal(
    messages.some(
      (message) =>
        message.ruleId === "examples/no-raw-styles" ||
        message.ruleId === "examples/no-layout-html-elements",
    ),
    false,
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
