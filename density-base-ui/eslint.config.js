import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityTokens from "../density-css/eslint-density-tokens.mjs";

const uncontrolledPropNames = [
  "defaultValue",
  "defaultChecked",
  "defaultOpen",
  "defaultSelected",
  "defaultExpanded",
  "defaultPressed",
  "defaultInputValue",
  "defaultSelectedValue",
  "defaultSnapPoint",
  "defaultTriggerId",
];

const uncontrolledPropSelector = uncontrolledPropNames
  .map((propName) =>
    [
      `JSXAttribute[name.name="${propName}"]`,
      `Property[key.name="${propName}"]`,
      `TSPropertySignature[key.name="${propName}"]`,
    ].join(", "),
  )
  .join(", ");

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "density/no-rogue-inline-style-tokens": "warn",
      "no-restricted-syntax": [
        "error",
        {
          selector: uncontrolledPropSelector,
          message:
            "density-base-ui interactive APIs must be controlled. Do not add uncontrolled default* props.",
        },
      ],
    },
  },
);
