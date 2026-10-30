import assert from "node:assert/strict";
import { test } from "vitest";

import { ESLint } from "eslint";
import densityTokens from "density-ui/eslint/core";
import densityBaseUi from "density-ui/eslint/react";
import baseUiConfig from "../../eslint.config.js";

async function lintBaseUiCode(code) {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: baseUiConfig,
  });

  const [result] = await eslint.lintText(code, {
    filePath: "src/Example.tsx",
  });

  return result.messages.map((message) => message.ruleId);
}

test("exports the Base UI authoring plugin through its public subpath", () => {
  assert.equal(
    typeof densityBaseUi.rules["no-uncontrolled-component-props"].create,
    "function",
  );
});

test("loads Density CSS lint rules through its public subpath", () => {
  const baseUiRules = baseUiConfig.find(
    (config) => config.plugins?.["density-react"],
  );

  assert.deepEqual(
    Object.keys(baseUiRules.plugins.density.rules),
    Object.keys(densityTokens.rules),
  );
  assert.equal(
    baseUiRules.rules["density/no-rogue-inline-style-tokens"],
    "warn",
  );
});

test("rejects uncontrolled Base UI component props", async () => {
  const ruleIds = await lintBaseUiCode(`
    interface Props {
      defaultOpen?: boolean;
    }
  `);

  assert(ruleIds.includes("density-react/no-uncontrolled-component-props"));
});
