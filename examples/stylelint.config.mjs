// cspell:ignore descriptionless

export default {
  ignoreFiles: ["src/dev.css"],
  plugins: ["./stylelint-density-examples.mjs"],
  reportDescriptionlessDisables: [true, { severity: "warning" }],
  reportNeedlessDisables: [true, { severity: "warning" }],
  rules: {
    "examples/no-custom-styles": [true, { severity: "warning" }],
    "comment-word-disallowed-list": [
      [/^stylelint-disable(?:\s|$)/u],
      { severity: "warning" },
    ],
  },
};
