import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityBaseUi from "density-base-ui/eslint-plugin";
import densityTokens from "density-css/eslint-plugin";
import densityExamples from "./eslint-density-examples.mjs";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
      "density-base-ui": densityBaseUi,
      "density-examples": densityExamples,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "density/no-rogue-inline-style-tokens": "error",
      "density/no-ui-text-style-overrides": [
        "error",
        {
          allowedStyleNames: ["code", "editor", "terminal", "table"],
        },
      ],
      "density-base-ui/no-uncontrolled-component-props": "warn",
    },
  },
  {
    files: ["src/**/*Example.tsx"],
    plugins: {
      "density-examples": densityExamples,
    },
    rules: {
      "density-examples/no-raw-styles": "warn",
      "density-examples/no-layout-html-elements": "warn",
    },
  },
);
