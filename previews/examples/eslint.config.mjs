import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityBaseUi from "density-ui/eslint/react";
import densityTokens from "density-ui/eslint/core";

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
      "density/no-rogue-inline-style-tokens": "error",
      "density/no-ui-text-style-overrides": [
        "error",
        {
          allowedStyleNames: ["code", "editor", "terminal", "table"],
        },
      ],
      "density-react/no-uncontrolled-component-props": "warn",
      "density-react/no-interactive-card-content": "error",
    },
  },
);
