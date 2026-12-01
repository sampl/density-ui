// cspell:ignore quasis
/* cspell:disable */
const colorFunctionPattern =
  /\b(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)\s*\(/i;
const hexColorPattern = /#[0-9a-f]{3,4}(?:[0-9a-f]{3,4})?\b/i;
const namedColorPattern =
  /\b(?:aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|green|greenyellow|grey|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen)\b/i;
/* cspell:enable */
const literalColorPattern = new RegExp(
  `${hexColorPattern.source}|${colorFunctionPattern.source}|${namedColorPattern.source}`,
  "i",
);
const literalSizePattern = /^[+-]?(?:\d*\.)?\d+(?:px|rem|em)$/i;
const colorKeyPattern =
  /(?:^|-)(color|background|border|fill|stroke|shadow|accent|surface|text)(?:$|-)/i;
const variableReferencePattern = /var\(\s*--[A-Za-z0-9_-]+/g;
const fontSizeKeyPattern = /^(?:fontSize|font)$/;

const getPropertyName = (key) => {
  if (!key) {
    return null;
  }

  if (key.type === "Identifier") {
    return key.name;
  }

  if (key.type === "Literal" && typeof key.value === "string") {
    return key.value;
  }

  return null;
};

const getStaticString = (node) => {
  if (!node) {
    return null;
  }

  if (node.type === "Literal" && typeof node.value === "string") {
    return node.value;
  }

  if (node.type === "TemplateLiteral" && node.expressions.length === 0) {
    return node.quasis[0]?.value.cooked ?? null;
  }

  return null;
};

const isInlineStyleObject = (node) =>
  node.parent?.type === "JSXExpressionContainer" &&
  node.parent.parent?.type === "JSXAttribute" &&
  node.parent.parent.name?.name === "style";

const isStyleObject = (node) => {
  if (isInlineStyleObject(node)) {
    return true;
  }

  if (node.parent?.type === "VariableDeclarator") {
    const variableName = node.parent.id?.name;
    return Boolean(variableName && /style/i.test(variableName));
  }

  if (node.parent?.type === "Property") {
    const propertyName = getPropertyName(node.parent.key);
    return Boolean(propertyName && /style/i.test(propertyName));
  }

  return false;
};

const isWithinStyleObject = (node) => {
  let currentNode = node;

  while (currentNode) {
    if (currentNode.type === "ObjectExpression" && isStyleObject(currentNode)) {
      return true;
    }

    currentNode = currentNode.parent;
  }

  return false;
};

const getStyleName = (node) => {
  let currentNode = node;

  while (currentNode) {
    if (currentNode.type === "Property") {
      const propertyName = getPropertyName(currentNode.key);

      if (propertyName) {
        return propertyName;
      }
    }

    currentNode = currentNode.parent;
  }

  return null;
};

const reportRogueStyleProperty = (context, property, propertyName, value) => {
  const normalizedProperty = propertyName.replace(/([a-z])([A-Z])/g, "$1-$2");
  // Ignore token names, but keep fallbacks visible to the literal-color check.
  const literalValue = value.replace(variableReferencePattern, "var(");
  if (
    colorKeyPattern.test(normalizedProperty) &&
    literalColorPattern.test(literalValue)
  ) {
    context.report({
      node: property.value,
      message:
        'Unexpected literal color "{{ value }}". Use Density core color tokens like var(--dn-color-*).',
      data: { value },
    });
    return;
  }

  if (fontSizeKeyPattern.test(propertyName) && literalSizePattern.test(value)) {
    context.report({
      node: property.value,
      message:
        'Unexpected literal font size "{{ value }}". Use Density core size tokens like var(--dn-size-*).',
      data: { value },
    });
  }
};

const noRogueInlineStyleTokens = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "discourage hard-coded design values in inline style objects",
    },
    schema: [],
    messages: {},
  },
  create(context) {
    return {
      ObjectExpression(node) {
        if (!isStyleObject(node)) {
          return;
        }

        for (const property of node.properties) {
          if (property.type !== "Property") {
            continue;
          }

          const propertyName = getPropertyName(property.key);
          const value = getStaticString(property.value);

          if (!propertyName || !value) {
            continue;
          }

          reportRogueStyleProperty(context, property, propertyName, value);
        }
      },
      JSXAttribute(node) {
        if (node.name?.name !== "fontSize") {
          return;
        }

        const value = getStaticString(node.value);

        if (!value || !/^\d+(?:\.\d+)?$/.test(value)) {
          return;
        }

        context.report({
          node: node.value,
          message:
            'Unexpected literal font size "{{ value }}". Use Density core size tokens like var(--dn-size-*).',
          data: { value },
        });
      },
    };
  },
};

const noUiTextStyleOverrides = {
  meta: {
    type: "problem",
    docs: {
      description:
        "keep app UI text sizing and weight inside Density presentations",
    },
    schema: [
      {
        type: "object",
        properties: {
          allowedStyleNames: {
            type: "array",
            items: { type: "string" },
            uniqueItems: true,
          },
        },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    const allowedStyleNames = new Set(
      context.options[0]?.allowedStyleNames ?? [],
    );

    return {
      Property(node) {
        const propertyName = getPropertyName(node.key);

        if (
          !["fontSize", "fontWeight"].includes(propertyName) ||
          !isWithinStyleObject(node)
        ) {
          return;
        }

        const styleName = getStyleName(node.parent);

        if (styleName && allowedStyleNames.has(styleName)) {
          return;
        }

        context.report({
          node,
          message:
            "Unexpected {{ propertyName }} override in app UI text. Use the Text component's size, emphasis, or title API instead.",
          data: { propertyName },
        });
      },
    };
  },
};

export default {
  rules: {
    "no-rogue-inline-style-tokens": noRogueInlineStyleTokens,
    "no-ui-text-style-overrides": noUiTextStyleOverrides,
  },
};
