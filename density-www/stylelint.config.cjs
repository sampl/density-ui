module.exports = {
  plugins: ["../density-css/stylelint-density-colors.mjs"],
  rules: {
    "density/no-rogue-tokens": [true, { enforceVariableContract: false }],
  },
};
