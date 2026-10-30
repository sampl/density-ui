module.exports = {
  plugins: ["./src/core/tooling/stylelint-density-colors.mjs"],
  rules: { "density/no-rogue-tokens": true },
  overrides: [
    {
      files: ["src/react/**/*.css"],
      rules: { "density/no-rogue-tokens": [true, { severity: "warning" }] },
    },
  ],
};
