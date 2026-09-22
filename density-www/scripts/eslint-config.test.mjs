import assert from "node:assert/strict";
import { test } from "vitest";

import { ESLint } from "eslint";
import websiteConfig from "../eslint.config.js";

async function lintExampleCode(code, filePath) {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: websiteConfig,
  });
  const [result] = await eslint.lintText(code, { filePath });

  return result.messages;
}

test("rejects asserted custom style objects in component examples", async () => {
  const messages = await lintExampleCode(
    `
      const styles = {
        content: {
          display: "grid",
          flex: 1,
          gap: "0.75rem",
          gridTemplateRows: "auto 1fr auto",
        },
      } as const;
    `,
    "src/components/examples/components/window/WindowExample.tsx",
  );

  assert(
    messages.some(
      (message) => message.ruleId === "density-www/no-custom-style-objects",
    ),
  );
});

test("allows literal local styles in component examples", async () => {
  const messages = await lintExampleCode(
    `const element = <div style={{ gridTemplateRows: "auto 1fr auto" }} />;`,
    "src/components/examples/components/window/WindowExample.tsx",
  );

  assert.equal(
    messages.some(
      (message) => message.ruleId === "density-www/no-custom-style-objects",
    ),
    false,
  );
});

test("does not apply the component-example rule to style demos", async () => {
  const messages = await lintExampleCode(
    `const styles = { content: { display: "grid" } } as const;`,
    "src/components/examples/styles/ComposedCardExample.tsx",
  );

  assert.equal(
    messages.some(
      (message) => message.ruleId === "density-www/no-custom-style-objects",
    ),
    false,
  );
});
