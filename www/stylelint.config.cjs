module.exports = {
  plugins: ["density-ui/stylelint"],
  rules: {
    "density/no-rogue-tokens": [true, { enforceVariableContract: false }],
  },
};
