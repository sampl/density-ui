const unwrapTypeAssertion = (node) => {
  let unwrappedNode = node;

  while (
    unwrappedNode?.type === "TSAsExpression" ||
    unwrappedNode?.type === "TSTypeAssertion" ||
    unwrappedNode?.type === "TypeCastExpression"
  ) {
    unwrappedNode = unwrappedNode.expression;
  }

  return unwrappedNode;
};

const noCustomStyleObjects = {
  meta: {
    type: "problem",
    docs: {
      description:
        "keep component examples on Density components and presentation APIs",
    },
    schema: [],
  },
  create(context) {
    return {
      VariableDeclarator(node) {
        if (
          node.id?.type !== "Identifier" ||
          !/style/i.test(node.id.name) ||
          unwrapTypeAssertion(node.init)?.type !== "ObjectExpression"
        ) {
          return;
        }

        context.report({
          node,
          message:
            "Component examples must not define custom style objects. Use Density components and composable Density attributes instead.",
        });
      },
    };
  },
};

export default {
  rules: {
    "no-custom-style-objects": noCustomStyleObjects,
  },
};
