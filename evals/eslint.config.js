import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["artifacts", "node_modules", "scaffold"] },
  js.configs.recommended,
  {
    files: ["**/*.mjs"],
    languageOptions: {
      globals: globals.node,
    },
  },
];
