import stylelint from "stylelint";

const ruleName = "examples/no-custom-styles";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected:
    "Prefer a Density component or presentation prop. Explain why this custom style block is needed.",
});

export default stylelint.createPlugin(ruleName, (enabled) => (root, result) => {
  if (!enabled) return;

  const blocks = new Set();
  root.walkDecls((declaration) => {
    blocks.add(
      declaration.parent.type === "root" ? declaration : declaration.parent,
    );
  });
  for (const node of blocks) {
    stylelint.utils.report({
      message: messages.rejected,
      node,
      result,
      ruleName,
    });
  }
});
