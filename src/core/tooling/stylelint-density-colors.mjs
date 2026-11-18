/* Density's Stylelint rule protects the public token contract in CSS. */
/* Theme values may be literal; implementation files must consume registered tokens. */
/* It also prevents accidental custom properties outside the Density namespace. */

import stylelint from "stylelint";
import { densityVariableNames } from "../variables.mjs";

const ruleName = "density/no-rogue-tokens";
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejectedColor: (value) =>
    `Unexpected literal color "${value}". Define color values in a theme file and use Density variables elsewhere.`,
  rejectedFontSize: (value) =>
    `Unexpected literal font size "${value}". Define theme values in a theme file and use Density variables elsewhere.`,
  rejectedToken: (property) =>
    `Unexpected token definition "${property}". Define theme tokens in a theme file.`,
  rejectedVariableNamespace: (property) =>
    `Unexpected custom property "${property}". Density custom properties must use the --dn- namespace.`,
  rejectedVariable: (property) =>
    `Unknown Density custom property "${property}". Add it to the Density core variable registry before using it.`,
});

/* cspell:disable */
const colorFunctionPattern =
  /\b(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)\s*\((?!\s*from\s)/i;
const hexColorPattern = /#[0-9a-f]{3,4}(?:[0-9a-f]{3,4})?\b/i;
const namedColorPattern =
  /\b(?:aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|green|greenyellow|grey|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen)\b/i;
/* cspell:enable */

const literalColorPattern = new RegExp(
  `${hexColorPattern.source}|${colorFunctionPattern.source}|${namedColorPattern.source}`,
  "i",
);
const literalSizePattern = /(?:^|\s|\()[+-]?(?:\d*\.)?\d+(?:px|rem|em)\b/i;
const sizeTokenPropertyPattern = /^--dn-(?:size|radius)-/;
const variableReferencePattern = /var\(\s*(--[A-Za-z0-9_-]+)/g;
const registeredVariables = new Set(densityVariableNames);

const getFileName = (root) => root.source?.input.file ?? "";
const isThemeFile = (fileName) =>
  fileName.endsWith("theme.css") ||
  fileName.replaceAll("\\", "/").includes("/themes/");
const isSizeTokenFile = (fileName) =>
  isThemeFile(fileName) || fileName.endsWith("internal.css");

const report = ({ declaration, message, result, severity, word }) => {
  stylelint.utils.report({
    message,
    node: declaration,
    result,
    ruleName,
    severity,
    word,
  });
};

const rule = stylelint.createPlugin(ruleName, (enabled, options = {}) => {
  return (root, result) => {
    if (!enabled) {
      return;
    }

    const fileName = getFileName(root);
    const allowColorLiterals = isThemeFile(fileName);
    const allowSizeLiterals = isSizeTokenFile(fileName);
    const severity = options.severity;
    const enforceVariableContract = options.enforceVariableContract !== false;
    const allowedCustomProperties = new Set(options.allowedCustomProperties);

    root.walkDecls((declaration) => {
      if (enforceVariableContract) {
        const referencedVariables = [
          ...declaration.value.matchAll(variableReferencePattern),
        ].map((match) => match[1]);
        const customProperties = [
          ...(declaration.prop.startsWith("--") ? [declaration.prop] : []),
          ...referencedVariables,
        ];

        for (const property of customProperties) {
          if (allowedCustomProperties.has(property)) {
            continue;
          }

          if (!property.startsWith("--dn-")) {
            report({
              declaration,
              message: messages.rejectedVariableNamespace(property),
              result,
              severity,
              word: property,
            });
            continue;
          }

          if (!registeredVariables.has(property)) {
            report({
              declaration,
              message: messages.rejectedVariable(property),
              result,
              severity,
              word: property,
            });
          }
        }
      }

      if (!allowColorLiterals) {
        const colorMatch = declaration.value
          .replace(variableReferencePattern, "var(")
          .match(literalColorPattern);

        if (colorMatch) {
          report({
            declaration,
            message: messages.rejectedColor(colorMatch[0]),
            result,
            severity,
            word: colorMatch[0],
          });
        }
      }

      if (!allowSizeLiterals && declaration.prop === "font-size") {
        const fontSizeMatch = declaration.value.match(literalSizePattern);

        if (fontSizeMatch) {
          report({
            declaration,
            message: messages.rejectedFontSize(fontSizeMatch[0].trim()),
            result,
            severity,
            word: fontSizeMatch[0].trim(),
          });
        }
      }

      if (
        !allowSizeLiterals &&
        sizeTokenPropertyPattern.test(declaration.prop) &&
        literalSizePattern.test(declaration.value)
      ) {
        report({
          declaration,
          message: messages.rejectedToken(declaration.prop),
          result,
          severity,
          word: declaration.prop,
        });
      }
    });
  };
});

rule.ruleName = ruleName;
rule.messages = messages;

export default rule;
export { ruleName, messages };
