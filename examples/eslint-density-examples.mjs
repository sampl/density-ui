const LAYOUT_ELEMENT_NAMES = new Set([
  "div",
  "section",
  "main",
  "header",
  "footer",
  "article",
  "aside",
  "nav",
]);

const isCustomStylesObject = (node) =>
  node.id?.type === "Identifier" &&
  /style/i.test(node.id.name) &&
  node.init?.type === "ObjectExpression";

const noRawStyles = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "keep full app examples on Density components and presentation APIs",
    },
    schema: [],
  },
  create(context) {
    return {
      VariableDeclarator(node) {
        if (!isCustomStylesObject(node)) {
          return;
        }

        context.report({
          node,
          message:
            "Examples must not define custom style objects. Use Density components and composable Density attributes instead.",
        });
      },
      JSXAttribute(node) {
        if (node.name?.name !== "style") {
          return;
        }

        context.report({
          node,
          message:
            "Examples must not use raw style props. Use Density components and composable Density attributes instead.",
        });
      },
    };
  },
};

const noLayoutHtmlElements = {
  meta: {
    type: "suggestion",
    docs: {
      description: "use Panel for full app example layout surfaces",
    },
    schema: [],
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const elementName = node.name?.name;

        if (!LAYOUT_ELEMENT_NAMES.has(elementName)) {
          return;
        }

        context.report({
          node,
          message:
            "Examples must use Panel instead of the {{ elementName }} layout element.",
          data: { elementName },
        });
      },
    };
  },
};

export default {
  rules: {
    "no-raw-styles": noRawStyles,
    "no-layout-html-elements": noLayoutHtmlElements,
  },
};
