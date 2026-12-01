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

function isCustomStylesObject({ id, init }) {
  if (id.type !== "Identifier") return false;
  const annotations = [id.typeAnnotation?.typeAnnotation];
  while (
    init &&
    ["TSAsExpression", "TSSatisfiesExpression", "TSTypeAssertion"].includes(
      init.type,
    )
  ) {
    annotations.push(init.typeAnnotation);
    init = init.expression;
  }
  return (
    init?.type === "ObjectExpression" &&
    (/^styles?$|Styles?$|_styles?$/u.test(id.name) ||
      annotations.some(({ typeName } = {}) => {
        const name = typeName?.right ?? typeName;
        return name?.name === "CSSProperties";
      }))
  );
}

function isStyleMember(node) {
  return (
    node?.type === "MemberExpression" &&
    (node.computed ? node.property.value : node.property.name) === "style"
  );
}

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
        if (!["style", "rowStyle"].includes(node.name?.name)) {
          return;
        }

        context.report({
          node,
          message:
            "Examples must not use raw style props. Use Density components and presentation props instead.",
        });
      },
      JSXOpeningElement(node) {
        if (node.name?.type !== "JSXIdentifier" || node.name.name !== "style") {
          return;
        }

        context.report({
          node,
          message:
            "Examples must not embed custom CSS in style elements. Use Density components and presentation props instead.",
        });
      },
      CallExpression(node) {
        const target = node.callee;
        if (
          target.type !== "MemberExpression" ||
          !isStyleMember(target.object) ||
          (target.computed ? target.property.value : target.property.name) !==
            "setProperty"
        ) {
          return;
        }

        context.report({
          node,
          message:
            "Examples must not write styles directly to the DOM. Use Density components and presentation props instead.",
        });
      },
      AssignmentExpression(node) {
        const target = node.left;
        if (!isStyleMember(target) && !isStyleMember(target.object)) return;

        context.report({
          node,
          message:
            "Examples must not write styles directly to the DOM. Use Density components and presentation props instead.",
        });
      },
    };
  },
};

const describeStyleSuppression = {
  meta: {
    type: "suggestion",
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          const directive = comment.value
            .trim()
            .match(/^eslint-disable(-next-line|-line)?\s+([\s\S]+)$/u);
          if (!directive) continue;
          const [, lineScope, body] = directive;
          const [rules, reason] = body.split(/\s+--+\s+/u, 2);
          if (
            !rules
              .split(/[\s,]+/u)
              .some((rule) =>
                [
                  "examples/no-raw-styles",
                  "examples/no-layout-html-elements",
                ].includes(rule),
              ) ||
            (lineScope && reason?.trim())
          ) {
            continue;
          }
          context.report({
            loc: comment.loc,
            message:
              "Disable the specific example styling rule on one line and explain why a Density presentation API cannot be used.",
          });
        }
      },
    };
  },
};

const noLayoutHtmlElements = {
  meta: {
    type: "suggestion",
    docs: {
      description: "use View for full app example layout surfaces",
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
            "Examples must use View instead of the {{ elementName }} layout element.",
          data: { elementName },
        });
      },
    };
  },
};

export default {
  rules: {
    "describe-style-suppression": describeStyleSuppression,
    "no-raw-styles": noRawStyles,
    "no-layout-html-elements": noLayoutHtmlElements,
  },
};
