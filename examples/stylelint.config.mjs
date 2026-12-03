// cspell:ignore descriptionless

export default {
  plugins: ["density-ui/stylelint", "./stylelint-density-examples.mjs"],
  defaultSeverity: "error",
  reportDescriptionlessDisables: [true, { severity: "error" }],
  reportNeedlessDisables: [true, { severity: "error" }],
  rules: {
    "density/no-rogue-tokens": [true, { enforceVariableContract: false }],
    "examples/no-custom-styles": true,
    "comment-word-disallowed-list": [[/^stylelint-disable(?:\s|$)/u]],
  },
};
