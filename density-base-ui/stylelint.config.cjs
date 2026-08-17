module.exports = {
  plugins: ["density-css/stylelint-plugin"],
  rules: {
    "density/no-rogue-tokens": [true, { severity: "warning" }],
  },
};
