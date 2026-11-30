import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Accordion, Table } from "./index";
import { ListRow } from "./components/List/ListRow";

const hoverStyles = [
  "src/theme/themes/density-modern-light.css",
  "src/theme/themes/density-modern-dark.css",
  "src/core/styles/clickable.css",
  "src/react/components/Accordion/Accordion.css",
  "src/react/components/Table/Table.css",
]
  .map((path) => readFileSync(path, "utf8"))
  .join("\n")
  // JSDOM has no pointer hover; keep the authored selectors and cascade intact.
  .replaceAll(":hover", "[data-test-hover]");

function hoverColor(element: Element): string {
  const computed = getComputedStyle(element);
  // JSDOM cannot serialize a background shorthand with an unresolved image.
  // Clickable rows paint their state color through this shared alias.
  let value = element.hasAttribute("data-dn-clickable")
    ? computed.getPropertyValue("--dn-clickable-background").trim()
    : computed.background;
  // JSDOM leaves custom properties unresolved. Follow their actual aliases.
  while (value.startsWith("var(")) {
    const expression = value.slice(4, -1);
    const comma = expression.indexOf(",");
    const name = expression.slice(0, comma < 0 ? undefined : comma).trim();
    let replacement = "";
    for (
      let scope: Element | null = element;
      scope;
      scope = scope.parentElement
    ) {
      replacement = getComputedStyle(scope).getPropertyValue(name).trim();
      if (replacement && replacement !== "initial") break;
    }
    value = replacement || expression.slice(comma + 1).trim();
  }
  const probe = document.createElement("span");
  probe.style.color = value;
  return getComputedStyle(probe).color;
}

describe.each([
  ["light", "rgba(17, 24, 39, 0.03)"],
  ["dark", "rgba(255, 255, 255, 0.04)"],
] as const)("shared row hover in Modern %s", (mode, expected) => {
  it.each([-1, 0, 1] as const)(
    "uses the same translucent overlay at parent depth %s",
    (depth) => {
      const style = document.createElement("style");
      style.textContent = hoverStyles;
      document.head.append(style);
      try {
        render(
          <div data-dn-theme={`density-modern-${mode}`} data-dn-depth={depth}>
            <ListRow title="List action" depth={depth} />
            <Accordion
              value={[]}
              headerDepth={depth}
              items={[{ id: "section", label: "Section", content: "Content" }]}
            />
            <Table
              columns={[{ key: "name", header: "Name" }]}
              rows={[{ name: "Table record" }]}
              hover
            />
          </div>,
        );
        const targets = [
          screen.getByRole("button", { name: "List action" }),
          screen.getByRole("button", { name: "Section" }),
          screen.getByRole("row", { name: "Table record" }),
        ];
        for (const target of targets) {
          target.setAttribute("data-test-hover", "");
          expect(hoverColor(target)).toBe(expected);
        }
      } finally {
        style.remove();
      }
    },
  );
});
