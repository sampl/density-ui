// cspell:ignore descriptionless

export default {
  ignoreFiles: ["src/dev.css"],
  plugins: ["density-ui/stylelint", "./stylelint-density-examples.mjs"],
  reportDescriptionlessDisables: [true, { severity: "warning" }],
  reportNeedlessDisables: [true, { severity: "warning" }],
  rules: {
    "density/no-rogue-tokens": [
      true,
      { enforceVariableContract: false, severity: "warning" },
    ],
    "examples/no-custom-styles": [true, { severity: "warning" }],
    "comment-word-disallowed-list": [
      [/^stylelint-disable(?:\s|$)/u],
      { severity: "warning" },
    ],
  },
};
