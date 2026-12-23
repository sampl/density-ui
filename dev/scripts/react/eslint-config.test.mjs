import assert from "node:assert/strict";
import { test } from "vitest";

import { ESLint } from "eslint";
import densityTokens from "density-ui/eslint/core";
import densityBaseUi from "density-ui/eslint/react";
import baseUiConfig from "../../../eslint.config.js";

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
  assert.equal(
    typeof densityBaseUi.rules["no-interactive-card-content"]?.create,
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

test("rejects interactive custom content in inline cards, aliases, and local item arrays", async () => {
  const cases = [
    `import { CheckboxCards } from "density-ui/react";
     const view = <CheckboxCards items={[{ value: "a", content: <button>Buy</button> }]} />;`,
    `import { RadioCards as Plans, Button as Action } from "density-ui/react";
     const plans = [{ value: "a", content: <Action>Buy</Action> }];
     const view = <Plans items={plans} />;`,
    `import * as Density from "density-ui/react";
     const description = <a href="/help">Help</a>;
     const plans = [{ value: "a", content: <span>{description}</span> }];
     const view = <Density.RadioCards items={plans} />;`,
    `import { CheckboxCards } from "../../index";
     const plans = ["a"].map(value => ({ value, content: <input /> }));
     const view = <CheckboxCards items={plans} />;`,
    `import { RadioCards } from "density-ui/react";
     const items = [{ value: "a", content: <span role="switch">Auto</span> }] as const;
     const view = <RadioCards items={items} />;`,
    `import { CheckboxCards } from "density-ui/react";
     const content = <span tabIndex={-1}>Details</span>;
     const items = [{ value: "a", content }];
     const view = <CheckboxCards items={items} />;`,
    `import { CheckboxCards } from "density-ui/react";
     const view = <CheckboxCards items={[{ value: "a", content: <span contentEditable /> }]} />;`,
    `import { RadioCards } from "density-ui/react";
     const view = <RadioCards items={[{ value: "a", content: <span onKeyDown={() => {}}>Run</span> }]} />;`,
  ];
  for (const code of cases) {
    const ruleIds = await lintBaseUiCode(code);
    assert(ruleIds.includes("density-react/no-interactive-card-content"), code);
  }
});

test("rejects interactive titles and subtitles in both card collections", async () => {
  for (const component of ["CheckboxCards", "RadioCards"]) {
    for (const field of ["title", "subtitle"]) {
      const ruleIds = await lintBaseUiCode(`
        import { ${component} } from "density-ui/react";
        const interactive = <button>Help</button>;
        const items = [{ value: "a", ${field}: interactive }];
        const view = <${component} items={items} />;
      `);
      assert(ruleIds.includes("density-react/no-interactive-card-content"));
    }
  }
});

test("accepts static card content and leaves unrelated component labels alone", async () => {
  const cases = [
    `import { CheckboxCards, View, Text } from "density-ui/react";
     const items = [{ value: "a", content: <View><Text>Team</Text><img alt="" src="/team.png" /></View> }];
     const view = <CheckboxCards items={items} />;`,
    `import { RadioCards } from "density-ui/react";
     const view = <RadioCards items={[{ value: "a", title: <span onMouseEnter={() => {}} contentEditable={false}>Help</span>, subtitle: <strong>Details</strong> }]} />;`,
    `import { RadioCards } from "other-library";
     const view = <RadioCards items={[{ value: "a", label: <button>Buy</button> }]} />;`,
    `import { RadioGroup } from "density-ui/react";
     const view = <RadioGroup items={[{ value: "a", label: <button>Buy</button> }]} />;`,
    `import { RadioCards } from "density-ui/react";
     const content = <button>Outside</button>;
     function Example() {
       const content = <span>Inside</span>;
       return <RadioCards items={[{ value: "a", content }]} />;
     }`,
  ];
  for (const code of cases) {
    const ruleIds = await lintBaseUiCode(code);
    assert(
      !ruleIds.includes("density-react/no-interactive-card-content"),
      code,
    );
  }
});
