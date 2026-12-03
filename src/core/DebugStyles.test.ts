// cspell:ignore atrule hotpink
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import postcss, { type AtRule, type Rule } from "postcss";
import { expect, test } from "vitest";

const css = postcss.parse(readFileSync("src/core/styles/debug.css", "utf8"));
const inspector = css.nodes.find(
  (node): node is AtRule => node.type === "atrule" && node.name === "supports",
);
const target = inspector?.nodes?.find(
  (node): node is Rule =>
    node.type === "rule" && node.selector.includes("[data-dn-layout]"),
);

function productionAttributes(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return productionAttributes(path);
    if (!/\.(css|tsx?|mjs)$/.test(entry.name) || entry.name.includes(".test."))
      return [];
    if (path.endsWith("/styles/debug.css")) return [];
    return readFileSync(path, "utf8").match(/data-dn-[a-z0-9-]+/g) ?? [];
  });
}

test("debug inspector covers library attributes with local content fragments", () => {
  expect(target?.type).toBe("rule");
  if (target?.type !== "rule") return;
  const attributes = [
    ...new Set([
      ...productionAttributes("src/core"),
      ...productionAttributes("src/react"),
    ]),
  ].sort();
  const fragments = new Map<string, string>();
  target.walkDecls(/^--dn-debug-attribute-/, (declaration) => {
    if (declaration.value !== '""')
      fragments.set(declaration.prop, declaration.value.replace(/\s+/g, " "));
  });
  const names = [...fragments.keys()]
    .map((name) => name.replace("--dn-debug-attribute-", "data-dn-"))
    .sort();
  expect(names).toEqual(attributes);
  for (const attribute of attributes) {
    const property = attribute.replace("data-dn-", "--dn-debug-attribute-");
    expect(
      target.nodes.some(
        (node) =>
          node.type === "decl" && node.prop === property && node.value === '""',
      ),
      attribute,
    ).toBe(true);
    expect(fragments.get(property), attribute).toBe(
      `"${attribute.replace("data-dn-", "")}=" attr(${attribute}) " "`,
    );
  }
});

test("debug inspector selects scoped HTML targets and excludes native non-generating elements", () => {
  if (target?.type !== "rule") throw new Error("Missing debug inspector");
  const scope = document.createElement("div");
  scope.setAttribute("data-dn-debug-mode", "");
  document.body.append(scope);
  try {
    for (const tag of ["div", "span", "button", "li", "a"]) {
      const element = document.createElement(tag);
      element.setAttribute("data-dn-size", "sm");
      scope.append(element);
      expect(element.matches(target.selector), tag).toBe(true);
    }
    for (const tag of [
      "input",
      "textarea",
      "select",
      "img",
      "video",
      "canvas",
      "iframe",
      "hr",
    ]) {
      const element = document.createElement(tag);
      element.setAttribute("data-dn-size", "sm");
      scope.append(element);
      expect(element.matches(target.selector), tag).toBe(false);
    }
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("data-dn-chart-mark", "");
    svg.append(path);
    scope.append(svg);
    expect(path.matches(target.selector)).toBe(false);
    expect(scope.matches(target.selector)).toBe(true);
    scope.removeAttribute("data-dn-debug-mode");
    expect(scope.querySelector("button")!.matches(target.selector)).toBe(false);
  } finally {
    scope.remove();
  }
});

test("debug inspector preserves target positioning and existing component pseudo-elements", () => {
  if (target?.type !== "rule") throw new Error("Missing debug inspector");
  expect(
    target.nodes
      .filter((node) => node.type === "decl")
      .map((node) => node.prop),
  ).not.toContain("position");
  const pseudoRules: string[] = [];
  target.walkRules((rule) => {
    if (rule.selector.includes("::before")) pseudoRules.push(rule.selector);
  });
  expect(pseudoRules).toHaveLength(1);
  const [selector] = pseudoRules;
  for (const className of [
    "dn-base-ui-timeline-item",
    "dn-base-ui-meter-fill",
    "dn-base-ui-command-group",
  ]) {
    expect(selector).toContain(className);
  }
  expect(selector).toContain("::after");
  expect(selector).not.toContain("dn-base-ui-choice-card");
  expect(inspector?.type === "atrule" && inspector.params).toContain(
    "anchor-scope",
  );
});

test("debug labels use fixed diagnostic text over a translucent base surface", () => {
  if (target?.type !== "rule") throw new Error("Missing debug inspector");
  const declarations = new Map<string, string>();
  target.walkRules((rule) => {
    if (rule.selector.includes("::before")) {
      rule.walkDecls((declaration) => {
        declarations.set(
          declaration.prop,
          declaration.value
            .replace(/\s+/g, " ")
            .replace(/\( /g, "(")
            .replace(/ \)/g, ")"),
        );
      });
    }
  });
  expect(declarations.get("all")).toBe("initial");
  expect(declarations.get("color")).toBe("hotpink");
  expect(declarations.get("font-size")).toBe("8px");
  expect(declarations.get("font-family")).toBe("monospace");
  expect(declarations.get("white-space")).toBe("normal");
  expect(declarations.get("position-area")).toBe("top span-right");
  expect(declarations.get("position-try-fallbacks")).toBe(
    "flip-block, flip-inline, flip-block flip-inline",
  );
  expect(declarations.get("margin-block")).toBe("2px");
  expect(declarations.has("top")).toBe(false);
  expect(declarations.has("left")).toBe(false);
  expect(declarations.get("background")).toBe(
    "color-mix(in srgb, var(--dn-color-depth-0) 80%, transparent)",
  );
  for (const property of ["border", "padding", "box-shadow"])
    expect(declarations.has(property), property).toBe(false);
});

test("debug labels select only the deepest eligible hovered element within their scope", () => {
  if (target?.type !== "rule") throw new Error("Missing debug inspector");
  const hover = target.nodes.find(
    (node): node is Rule =>
      node.type === "rule" && node.selector.includes(":hover"),
  );
  expect(hover?.selector).toBe("&:hover:not(:has(&:hover))");
  if (!hover) throw new Error("Missing hover selector");
  // jsdom cannot synthesize pointer hover; retain the authored selector relationships.
  const selector = hover.selector
    .replaceAll("&", `:is(${target.selector})`)
    .replaceAll(":hover", "[data-test-hover]");
  const scope = document.createElement("div");
  scope.setAttribute("data-dn-debug-mode", "");
  scope.innerHTML = `<section data-dn-size="lg" data-test-hover>
    <span data-dn-depth="1" data-test-hover><em>Plain content</em></span>
    <input data-dn-typable data-test-hover />
  </section>`;
  document.body.append(scope);
  try {
    const parent = scope.querySelector("section")!;
    const child = scope.querySelector("span")!;
    const input = scope.querySelector("input")!;
    expect(parent.matches(selector)).toBe(false);
    expect(child.matches(selector)).toBe(true);
    expect(input.matches(selector)).toBe(false);
    child.removeAttribute("data-test-hover");
    expect(parent.matches(selector)).toBe(true);
    const outside = document.createElement("span");
    outside.setAttribute("data-dn-size", "sm");
    outside.setAttribute("data-test-hover", "");
    scope.after(outside);
    try {
      expect(outside.matches(selector)).toBe(false);
      expect(parent.matches(selector)).toBe(true);
      scope.removeAttribute("data-dn-debug-mode");
      expect(parent.matches(selector)).toBe(false);
    } finally {
      outside.remove();
    }
  } finally {
    scope.remove();
  }
});
