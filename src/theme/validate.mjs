import postcss from "postcss";
import { convert, utils } from "@asamuzakjp/css-color";
import { lexer } from "css-tree";
import { densityThemeVariables, densityThemeContrastPairs } from "./index.mjs";
import {
  densityScopedColorDefaults,
  densityScopedEffectDefaults,
} from "./defaults.mjs";
import { contrastRatio } from "./contrast.mjs";
import {
  densityDerivedPaletteVariableNames,
  densityPaletteHues,
} from "./palette.mjs";
import {
  densityDepthStripeVariableNames,
  readDepthColorReference,
} from "./depths.mjs";

const variables = new Map(
  densityThemeVariables.map((variable) => [variable.name, variable]),
);
const derivedPaletteVariables = new Set(densityDerivedPaletteVariableNames);
const depthStripeVariables = new Set(densityDepthStripeVariableNames);
const namedClickableVariable = new RegExp(
  `^--dn-color-clickable-(?:${densityPaletteHues.join("|")})-`,
);
const contextKeywords =
  /\b(?:currentColor|inherit|initial|unset|revert|revert-layer|none)\b/i;

const selectorContext = (selector) => {
  selector = selector.trim();
  if (selector.startsWith(":where(") && selector.endsWith(")"))
    selector = selector.slice(7, -1).trim();
  if (selector === ":root" || selector === ":root:not([data-dn-theme])")
    return { theme: null };
  const match = /^\[data-dn-theme\s*=\s*(["'])([^"']+)\1\]$/.exec(selector);
  return match ? { theme: match[2] } : null;
};

// Resolve references before validating values so missing or cyclic aliases cannot
// be mistaken for transparent colors by a permissive color conversion library.
const resolveReferences = (declarations) => {
  const cache = new Map();
  const cyclic = new Set();
  const visited = new Set();
  const visit = (name, path = []) => {
    const index = path.indexOf(name);
    if (index !== -1) {
      for (const member of path.slice(index)) cyclic.add(member);
      return;
    }
    if (visited.has(name) || !declarations.has(name)) return;
    // CSS cycles include references in unused fallbacks. Quoted text and comments
    // are not references even when they contain the characters "var(".
    const value = declarations
      .get(name)
      .value.replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "");
    for (const match of value.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)/gi))
      visit(match[1], [...path, name]);
    visited.add(name);
  };
  for (const name of declarations.keys()) visit(name);
  const resolve = (name, chain = []) => {
    if (cyclic.has(name) || chain.includes(name))
      throw Object.assign(
        new Error(`Cyclic reference: ${[...chain, name].join(" → ")}.`),
        { code: "cycle" },
      );
    if (cache.has(name)) return cache.get(name);
    if (!declarations.has(name)) throw new Error(`Missing variable ${name}.`);
    const text = declarations.get(name).value.replace(/\/\*[\s\S]*?\*\//g, "");
    const result = substitute(text, [...chain, name]);
    cache.set(name, result);
    return result;
  };
  const substitute = (text, chain) => {
    let result = "";
    let offset = 0;
    // Values are CSS strings, so ignore function-like text inside quoted font names.
    let quote = null;
    for (let index = 0; index < text.length; index += 1) {
      if (text[index] === "\\") {
        index += 1;
        continue;
      }
      if (quote) {
        if (text[index] === quote) quote = null;
        continue;
      }
      if (text[index] === '"' || text[index] === "'") {
        quote = text[index];
        continue;
      }
      if (text.slice(index, index + 4).toLowerCase() !== "var(") continue;
      let depth = 1;
      let comma = -1;
      let end = index + 4;
      let nestedQuote = null;
      for (; end < text.length; end += 1) {
        const character = text[end];
        if (character === "\\") {
          end += 1;
          continue;
        }
        if (nestedQuote) {
          if (character === nestedQuote) nestedQuote = null;
          continue;
        }
        if (character === '"' || character === "'") {
          nestedQuote = character;
          continue;
        }
        if (character === "(") depth += 1;
        if (character === ")") depth -= 1;
        if (depth === 0) break;
        if (character === "," && depth === 1 && comma === -1) comma = end;
      }
      if (depth !== 0) throw new Error("Unclosed var() expression.");
      const name = text.slice(index + 4, comma === -1 ? end : comma).trim();
      if (!/^--[A-Za-z0-9_-]+$/.test(name))
        throw new Error(`Unsupported variable reference ${name}.`);
      let replacement;
      try {
        replacement = resolve(name, chain);
      } catch (error) {
        if (comma === -1 || error.code === "cycle") throw error;
        replacement = substitute(text.slice(comma + 1, end).trim(), chain);
      }
      result += text.slice(offset, index) + replacement;
      offset = end + 1;
      index = end;
    }
    return result + text.slice(offset);
  };
  return resolve;
};

const locationOf = (node, from) =>
  node?.source?.start
    ? {
        ...(from ? { file: from } : {}),
        line: node.source.start.line,
        column: node.source.start.column,
      }
    : undefined;

export const validateTheme = (source, options = {}) => {
  const findings = [];
  const add = (code, message, details = {}) =>
    findings.push({
      code,
      severity: "error",
      message,
      variables: [],
      ...details,
    });
  let root;
  try {
    root = postcss.parse(source, { from: options.from });
  } catch (error) {
    add("css-syntax", error.reason ?? error.message, {
      location: {
        ...(options.from ? { file: options.from } : {}),
        line: error.line ?? 1,
        column: error.column ?? 1,
      },
    });
    return { valid: false, findings, themes: [] };
  }
  const records = [];
  root.walkAtRules((node) =>
    add(
      "unsupported-scope",
      `Cannot evaluate @${node.name} without rendering or loading external styles.`,
      { location: locationOf(node, options.from) },
    ),
  );
  root.walkRules((rule) => {
    if (rule.parent.type !== "root") return;
    const contexts = rule.selector.split(",").map(selectorContext);
    if (contexts.some((context) => !context)) {
      add(
        "unsupported-scope",
        `Unsupported theme selector: ${rule.selector}.`,
        { location: locationOf(rule, options.from) },
      );
      return;
    }
    for (const node of rule.nodes) {
      if (node.type === "comment") continue;
      // A concrete palette also declares the native browser appearance. This is
      // metadata, not an input to token resolution or contrast calculations.
      if (node.type === "decl" && node.prop === "color-scheme") {
        if (!["light", "dark"].includes(node.value) || node.important)
          add(
            "unsupported-declaration",
            "Theme color-scheme must be light or dark without !important.",
            { location: locationOf(node, options.from) },
          );
        continue;
      }
      if (node.type !== "decl" || !node.prop.startsWith("--")) {
        add(
          "unsupported-declaration",
          "Theme rules must contain custom-property declarations only.",
          { location: locationOf(node, options.from) },
        );
        continue;
      }
      if (node.important)
        add(
          "unsupported-important",
          "Important declarations require cascade evaluation and are not supported.",
          { variables: [node.prop], location: locationOf(node, options.from) },
        );
      for (const context of contexts)
        records.push({ ...context, name: node.prop, value: node.value, node });
    }
  });
  const named = [
    ...new Set(records.map((record) => record.theme).filter(Boolean)),
  ];
  // Modern's root colors and named foundations form one theme in its standalone
  // stylesheet. Root declarations never fill gaps in other named palettes.
  const defaultTheme = named.includes("density-modern-light")
    ? "density-modern-light"
    : named.length === 1
      ? named[0]
      : "default";
  for (const record of records) record.theme ??= defaultTheme;
  const ids = [...new Set(records.map((record) => record.theme))];
  if (options.theme && !ids.includes(options.theme))
    add("missing-theme", `Theme ${options.theme} was not found.`, {
      theme: options.theme,
    });
  if (ids.length === 0 && findings.length === 0)
    add("missing-theme", "No theme declarations were found.");
  const themes = [];
  for (const id of ids.filter((id) => !options.theme || id === options.theme)) {
    const themeRecords = records.filter((record) => record.theme === id);
    const seenDeclarations = new Set();
    for (const record of themeRecords) {
      if (
        !record.name.startsWith("--dn-") ||
        (variables.has(record.name) &&
          !depthStripeVariables.has(record.name)) ||
        seenDeclarations.has(record.node)
      )
        continue;
      seenDeclarations.add(record.node);
      const diagnostic = {
        theme: id,
        variables: [record.name],
        location: locationOf(record.node, options.from),
      };
      if (depthStripeVariables.has(record.name)) {
        if (
          record.value.trim().toLowerCase() !== "initial" &&
          !readDepthColorReference(record.value)
        )
          add(
            "invalid-value",
            `${record.name} must reference a signed depth color or use initial.`,
            diagnostic,
          );
      } else if (
        derivedPaletteVariables.has(record.name) ||
        namedClickableVariable.test(record.name)
      )
        add(
          "derived-variable",
          `${record.name} is derived from the five palette hues.`,
          diagnostic,
        );
      else
        add(
          "unknown-variable",
          `Unknown theme variable ${record.name}.`,
          diagnostic,
        );
    }
    themes.push({ id });
    const declarations = new Map();
    for (const record of themeRecords) declarations.set(record.name, record);
    const details = { theme: id };
    // Core supplies scoped defaults even when the theme omits them.
    const effectiveDeclarations = new Map(declarations);
    for (const { name, fallbackTo, initialValue } of [
      ...densityScopedColorDefaults,
      ...densityScopedEffectDefaults,
    ]) {
      if (!declarations.has(name)) {
        effectiveDeclarations.set(name, {
          value: fallbackTo ? `var(${fallbackTo})` : initialValue,
        });
      }
    }
    const resolve = resolveReferences(effectiveDeclarations);
    const colors = new Map();
    const omittedOverrides = new Map();
    const layeredShadows = densityScopedEffectDefaults.some(
      ({ name, valueType }) =>
        valueType === "shadow-list" && declarations.has(name),
    );
    for (const variable of densityThemeVariables) {
      const name = variable.name;
      const declaration = declarations.get(name);
      const diagnostic = {
        ...details,
        variables: [name],
        location: locationOf(declaration?.node, options.from),
      };
      if (!declaration) {
        if (
          variable.valueType === "background-image" ||
          variable.valueType === "shadow-list"
        )
          continue;
        if (variable.fallbackTo)
          omittedOverrides.set(name, variable.fallbackTo);
        else add("missing-variable", `Missing ${name}.`, diagnostic);
        continue;
      }
      if (depthStripeVariables.has(name)) continue;
      let value;
      try {
        value = resolve(name);
      } catch (error) {
        add("unresolved-variable", error.message, diagnostic);
        continue;
      }
      if (variable.valueType !== "color") {
        if (
          /^(?:inherit|initial|unset|revert|revert-layer)$/i.test(
            value.trim(),
          ) ||
          /\b(?:env|attr)\s*\(/i.test(value) ||
          /\bcurrentColor\b/i.test(value)
        ) {
          add(
            "unresolved-value",
            `Cannot resolve ${name} without external context.`,
            diagnostic,
          );
          continue;
        }
        const match =
          variable.valueType === "font-family"
            ? lexer.matchProperty("font-family", value)
            : variable.valueType === "shadow" ||
                variable.valueType === "shadow-list"
              ? lexer.matchProperty("box-shadow", value)
              : variable.valueType === "background-image"
                ? lexer.matchProperty("background-image", value)
                : lexer.matchType(variable.valueType, value);
        const invalidNone =
          /^none$/i.test(value.trim()) &&
          (variable.valueType === "shadow-list" ||
            (variable.valueType === "shadow" && layeredShadows));
        const property = name.startsWith("--dn-radius-")
          ? "border-top-left-radius"
          : /-font$/.test(name)
            ? "font-size"
            : /-line$/.test(name)
              ? "line-height"
              : null;
        if (
          match.error ||
          invalidNone ||
          (property && lexer.matchProperty(property, value).error)
        )
          add(
            "invalid-value",
            invalidNone
              ? `Use a transparent zero shadow (0 0 0 0 transparent) for ${name}; none cannot compose with surface shadows.`
              : `Invalid ${variable.valueType} for ${name}: ${value}.`,
            diagnostic,
          );
        continue;
      }
      if (contextKeywords.test(value) || /\benv\s*\(/i.test(value)) {
        add(
          "unresolved-value",
          `Cannot resolve ${name} without external color context.`,
          diagnostic,
        );
        continue;
      }
      if (!utils.isColor(value)) {
        add(
          "invalid-value",
          `Invalid color for ${name}: ${value}.`,
          diagnostic,
        );
        continue;
      }
      try {
        const color = convert.colorToRgb(value);
        if (color.length !== 4 || !color.every(Number.isFinite))
          throw new Error("Unresolved color channels.");
        if (name === "--dn-color-modal-backdrop" && color[3] >= 1) {
          add(
            "invalid-value",
            `${name} must have opacity below 100%.`,
            diagnostic,
          );
          continue;
        }
        colors.set(name, color);
      } catch (error) {
        add(
          "unresolved-value",
          `Cannot resolve color for ${name}: ${error.message}`,
          diagnostic,
        );
      }
    }
    for (const [name, fallbackTo] of omittedOverrides) {
      let source = fallbackTo;
      const seen = new Set([name]);
      while (omittedOverrides.has(source) && !seen.has(source)) {
        seen.add(source);
        source = omittedOverrides.get(source);
      }
      if (colors.has(source)) {
        if (effectiveDeclarations.has(name))
          colors.set(name, colors.get(source));
        add("missing-override", `Missing ${name}. Using ${fallbackTo}.`, {
          ...details,
          severity: "warning",
          variables: [name, fallbackTo],
        });
      }
    }
    for (const pair of densityThemeContrastPairs) {
      const names = [
        pair.foreground,
        pair.background,
        ...(pair.backdrop ? [pair.backdrop] : []),
      ];
      const locations = names
        .map((name) => locationOf(declarations.get(name)?.node, options.from))
        .filter(Boolean);
      const diagnostic = {
        ...details,
        variables: names,
        relationship: pair.id,
        minimum: pair.minimum,
        location: locations[0],
        relatedLocations: locations.slice(1),
      };
      if (names.some((name) => !colors.has(name))) {
        add(
          "unresolved-contrast",
          `Cannot check ${pair.foreground} against ${pair.background}: one or more colors are unresolved.`,
          diagnostic,
        );
        continue;
      }
      const ratio = contrastRatio(
        colors.get(pair.foreground),
        colors.get(pair.background),
        pair.backdrop ? colors.get(pair.backdrop) : undefined,
      );
      if (ratio === null)
        add(
          "unresolved-contrast",
          `Cannot check ${pair.foreground} against ${pair.background}: an opaque backdrop must be declared for the translucent background.`,
          diagnostic,
        );
      else if (ratio < pair.minimum)
        add(
          "contrast-failure",
          `${pair.foreground} against ${pair.background} has contrast ${ratio.toFixed(2)}; requires ${pair.minimum}.`,
          { ...diagnostic, ratio },
        );
    }
  }
  return {
    valid: !findings.some((finding) => finding.severity === "error"),
    findings,
    themes,
  };
};
