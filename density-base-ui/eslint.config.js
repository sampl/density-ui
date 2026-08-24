import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityTokens from "density-css/eslint-plugin";
import densityBaseUi from "./eslint-density-base-ui.mjs";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
      "density-base-ui": densityBaseUi,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "density/no-rogue-inline-style-tokens": "warn",
      "density-base-ui/no-uncontrolled-component-props": "error",
    },
  },
  {
    files: ["preview/**/*.{ts,tsx}"],
    rules: {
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
);
