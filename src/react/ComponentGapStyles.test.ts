import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it.each([
  ["Combobox", "dn-base-ui-combobox-popup", 1],
  ["Combobox", "dn-base-ui-combobox-list", 1],
  ["ContextMenu", "dn-base-ui-context-menu-popup", 1],
  ["DropdownMenu", "dn-base-ui-dropdown-menu-popup", 1],
  ["Command", "dn-base-ui-command-group", 1],
  ["Checkbox", "dn-base-ui-checkbox", 3],
  ["RadioGroup", "dn-base-ui-radio", 3],
] as const)(
  "%s uses a shared density gap for %s",
  (component, className, step) => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      `src/react/components/${component}/${component}.css`,
      "utf8",
    );
    const element = document.createElement("div");
    element.className = className;
    document.head.append(style);
    document.body.append(element);
    try {
      expect(getComputedStyle(element).gap).toBe(`var(--dn-padding-${step})`);
      element.style.gap = "11px";
      expect(getComputedStyle(element).gap).toBe("11px");
    } finally {
      element.remove();
      style.remove();
    }
  },
);
