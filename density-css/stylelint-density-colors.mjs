import stylelint from "stylelint";

const ruleName = "density/no-literal-colors-outside-colors";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (value) =>
    `Unexpected literal color "${value}". Define color values in colors.css and use variables elsewhere.`,
});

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

const rule = stylelint.createPlugin(ruleName, (enabled) => {
  return (root, result) => {
    if (!enabled || root.source?.input.file?.endsWith("colors.css")) {
      return;
    }

    root.walkDecls((declaration) => {
      const match = declaration.value.match(literalColorPattern);

      if (!match) {
        return;
      }

      stylelint.utils.report({
        message: messages.rejected(match[0]),
        node: declaration,
        result,
        ruleName,
        word: match[0],
      });
    });
  };
});

rule.ruleName = ruleName;
rule.messages = messages;

export default rule;
export { ruleName, messages };
