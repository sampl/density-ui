import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityTokens from "./src/core/tooling/eslint-density-tokens.mjs";
import densityBaseUi from "./src/react/tooling/eslint-density-react.mjs";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
      "density-react": densityBaseUi,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "density/no-rogue-inline-style-tokens": "warn",
      "density-react/no-uncontrolled-component-props": "error",
      "density-react/no-interactive-card-content": "error",
    },
  },
  {
    files: ["src/react/component-api/componentApiTypes.ts"],
    rules: {
      // This metadata and its schema record Base UI passthrough prop names verbatim.
      "density-react/no-uncontrolled-component-props": "off",
    },
  },
  {
    files: ["dev/scripts/react/fixtures/component-api/ExternalControl.ts"],
    rules: {
      // This extractor fixture verifies that external uncontrolled props are reported as passthrough metadata.
      "density-react/no-uncontrolled-component-props": "off",
    },
  },
  {
    files: ["previews/components/src/**/*.{ts,tsx}"],
    rules: {
      "density/no-rogue-inline-style-tokens": "error",
      "density/no-ui-text-style-overrides": [
        "error",
        {
          allowedStyleNames: ["code", "editor", "terminal", "table"],
        },
      ],
      "density-react/no-uncontrolled-component-props": "warn",
    },
  },
);
