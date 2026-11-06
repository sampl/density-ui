import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Badge,
  Button,
  ListItem,
  Navigation,
  Pagination,
  Select,
  Tree,
} from "../../index";

const style = document.createElement("style");
beforeAll(() => {
  style.textContent = [
    "src/core/styles/clickable.css",
    "src/react/shared/icons/supporting-icons.css",
    ...["Badge", "Button", "ListItem", "Navigation", "Select", "Tree"].map(
      (name) => `src/react/components/${name}/${name}.css`,
    ),
  ]
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");
  document.head.append(style);
});
afterAll(() => style.remove());

type Specificity = readonly [number, number, number];

// This follows the existing declaration tests; it ranks the selectors used here,
// rather than implementing a general CSS cascade engine.
const selectorSpecificity = (selectorText: string): Specificity => {
  // :where contributes no specificity, including nested functional selectors.
  let selector = "";
  for (let index = 0; index < selectorText.length; index += 1) {
    if (!selectorText.startsWith(":where(", index)) {
      selector += selectorText[index];
      continue;
    }

    let depth = 1;
    index += ":where(".length;
    while (index < selectorText.length && depth > 0) {
      if (selectorText[index] === "(") depth += 1;
      if (selectorText[index] === ")") depth -= 1;
      index += 1;
    }
    index -= 1;
  }
  const idCount = selector.match(/#[\w-]+/g)?.length ?? 0;
  const classLikeCount =
    (selector.match(/\.[\w-]+/g)?.length ?? 0) +
    (selector.match(/\[[^\]]+\]/g)?.length ?? 0) +
    (selector.match(/:(?!:)[\w-]+(?:\([^)]*\))?/g)?.length ?? 0);
  const typeCount =
    selector
      .replace(/#[\w-]+/g, " ")
      .replace(/\.[\w-]+/g, " ")
      .replace(/\[[^\]]+\]/g, " ")
      .replace(/:{1,2}[\w-]+(?:\([^)]*\))?/g, " ")
      .match(/\b[a-z][\w-]*\b/gi)?.length ?? 0;

  return [idCount, classLikeCount, typeCount];
};

const splitSelectorList = (selectorText: string) => {
  const selectors: string[] = [];
  let parenthesisDepth = 0;
  let selectorStart = 0;

  for (let index = 0; index < selectorText.length; index += 1) {
    const character = selectorText[index];

    if (character === "(") {
      parenthesisDepth += 1;
    } else if (character === ")") {
      parenthesisDepth -= 1;
    } else if (character === "," && parenthesisDepth === 0) {
      selectors.push(selectorText.slice(selectorStart, index).trim());
      selectorStart = index + 1;
    }
  }

  selectors.push(selectorText.slice(selectorStart).trim());
  return selectors;
};

const compareSpecificity = (
  firstSpecificity: Specificity,
  secondSpecificity: Specificity,
) => {
  for (let index = 0; index < firstSpecificity.length; index += 1) {
    const difference = firstSpecificity[index] - secondSpecificity[index];

    if (difference !== 0) {
      return difference;
    }
  }

  return 0;
};

// Inspect authored declarations because jsdom does not resolve inherited theme tokens.
function declaration(element: Element, property: string) {
  let value = "";
  let specificity: Specificity = [0, 0, 0];
  for (const rule of Array.from(style.sheet!.cssRules)) {
    if (!(rule instanceof CSSStyleRule)) continue;
    const candidate = rule.style.getPropertyValue(property);
    if (!candidate) continue;
    for (const selector of splitSelectorList(rule.selectorText)) {
      const priority = selectorSpecificity(selector);
      if (
        element.matches(selector) &&
        compareSpecificity(priority, specificity) >= 0
      ) {
        value = candidate;
        specificity = priority;
      }
    }
  }
  return value;
}

const iconColor = (element: Element) => declaration(element, "color");
const stepped = "var(--dn-color-text-step-down)";
const supporting = stepped;

function slots() {
  return {
    childrenStart: <svg data-testid="start" />,
    childrenEnd: (
      <>
        <svg data-testid="end" />
        <Button aria-label="Nested action">
          <svg data-testid="nested" />
        </Button>
      </>
    ),
  };
}

describe("supporting icon slots", () => {
  it.each(["Badge", "ListItem", "Navigation", "Tree"])(
    "styles direct SVGs in %s without changing nested control icons",
    (component) => {
      const content = slots();
      switch (component) {
        case "Badge":
          render(<Badge {...content}>Label</Badge>);
          break;
        case "ListItem":
          render(<ListItem as="div" title="Label" {...content} />);
          break;
        case "Navigation":
          render(
            <Navigation
              activeId="item"
              items={[
                { id: "item", label: "Label", href: "#item", ...content },
              ]}
            />,
          );
          break;
        case "Tree":
          render(
            <Tree
              aria-label="Files"
              items={[{ id: "item", label: "Label", ...content }]}
            />,
          );
          break;
      }
      expect(iconColor(screen.getByTestId("start"))).toBe(supporting);
      expect(iconColor(screen.getByTestId("end"))).toBe(supporting);
      expect(iconColor(screen.getByTestId("nested"))).toBe("currentColor");
      expect(screen.getByTestId("start").parentElement?.tagName).toBe("SPAN");
    },
  );

  it.each([
    undefined,
    "secondary",
    "outline",
    "ghost-primary",
    "ghost-secondary",
    "ghost-tertiary",
  ] as const)(
    "steps down Badge icons at %s emphasis and preserves text-relative geometry",
    (emphasis) => {
      render(
        <Badge emphasis={emphasis} childrenStart={<svg data-testid="icon" />}>
          Label
        </Badge>,
      );
      const icon = screen.getByTestId("icon");
      expect(iconColor(icon)).toBe(stepped);
      expect(declaration(icon, "width")).toBe("1em");
      expect(declaration(icon, "height")).toBe("1em");
    },
  );

  it("preserves primary Badge foreground, including inherited emphasis and explicit overrides", () => {
    const { rerender } = render(
      <div data-dn-emphasis="primary">
        <Badge childrenStart={<svg />}>Label</Badge>
      </div>,
    );
    expect(iconColor(screen.getByText("Label").querySelector("svg")!)).toBe(
      "currentColor",
    );
    rerender(
      <div data-dn-emphasis="primary">
        <Badge emphasis="secondary" childrenStart={<svg />}>
          Label
        </Badge>
      </div>,
    );
    expect(iconColor(screen.getByText("Label").querySelector("svg")!)).toBe(
      stepped,
    );
    rerender(
      <div data-dn-emphasis="secondary">
        <Badge emphasis="primary" childrenStart={<svg />}>
          Label
        </Badge>
      </div>,
    );
    expect(iconColor(screen.getByText("Label").querySelector("svg")!)).toBe(
      "currentColor",
    );
  });

  it("retains Navigation disabled foreground and Tree disabled opacity", () => {
    render(
      <>
        <Navigation
          activeId="item"
          items={[
            {
              id: "item",
              label: "Disabled navigation",
              disabled: true,
              childrenStart: <svg />,
            },
          ]}
        />
        <Tree
          aria-label="Files"
          items={[
            {
              id: "item",
              label: "Disabled tree",
              disabled: true,
              childrenStart: <svg />,
            },
          ]}
        />
      </>,
    );
    expect(
      iconColor(
        screen
          .getByRole("button", { name: "Disabled navigation" })
          .querySelector("svg")!,
      ),
    ).toBe("currentColor");
    const row = screen
      .getByText("Disabled tree")
      .closest(".dn-base-ui-tree-row")!;
    expect(iconColor(row.querySelector("svg")!)).toBe(stepped);
    expect(declaration(row, "opacity")).toBe("0.5");
  });
});

it("preserves primary Tree icon foreground and its independent expansion geometry", () => {
  render(
    <Tree
      aria-label="Files"
      emphasis="primary"
      items={[
        {
          id: "branch",
          label: "Branch",
          childrenStart: <svg data-testid="tree-slot" />,
          children: [{ id: "leaf", label: "Leaf" }],
        },
      ]}
    />,
  );
  const icon = screen.getByTestId("tree-slot");
  const row = icon.closest(".dn-base-ui-tree-row")!;
  const chevron = row.querySelector(".dn-base-ui-tree-chevron-icon")!;
  expect(iconColor(icon)).toBe("currentColor");
  expect(iconColor(chevron)).toBe("currentColor");
  expect(declaration(chevron, "width")).toBe("0.75rem");
  expect(declaration(chevron.parentElement!, "width")).toBe("1rem");
});

it("preserves ListItem's legacy primary slot policy and disabled supporting text alias", () => {
  const { rerender } = render(
    <ListItem
      title="Label"
      data-dn-emphasis="primary"
      childrenStart={<svg data-testid="list-slot" />}
    />,
  );
  expect(iconColor(screen.getByTestId("list-slot"))).toBe(stepped);
  rerender(
    <ListItem
      disabled
      title="Label"
      childrenStart={<svg data-testid="list-slot" />}
    />,
  );
  const icon = screen.getByTestId("list-slot");
  expect(iconColor(icon)).toBe(stepped);
  expect(
    declaration(
      icon.closest(".dn-base-ui-list-item")!,
      "--dn-color-text-step-down",
    ),
  ).toBe("var(--dn-clickable-foreground)");
});

describe("built-in supporting indicators", () => {
  it.each([{}, { emphasis: "primary" as const }, { disabled: true }])(
    "keeps Button content icons separate from its compact chevron: %j",
    (props) => {
      render(
        <Button showChevron {...props}>
          <svg data-testid="content" />
          Actions
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Actions" });
      const chevron = button.querySelector(".dn-base-ui-button-chevron")!;
      expect(iconColor(screen.getByTestId("content"))).toBe("currentColor");
      expect(iconColor(chevron)).toBe(
        props.emphasis || props.disabled ? "currentColor" : stepped,
      );

      expect(declaration(chevron, "width")).toBe("0.75rem");
      expect(declaration(chevron, "height")).toBe("0.75rem");
      expect(declaration(chevron, "transform")).toBe("rotate(90deg)");
    },
  );

  it.each([{}, { emphasis: "primary" as const }, { disabled: true }])(
    "applies the compact Select indicator policy only to the built-in icon: %j",
    (props) => {
      const { rerender } = render(
        <Select
          items={[{ value: "one", label: "One" }]}
          value="one"
          {...props}
        />,
      );
      const trigger = screen.getByRole("combobox");
      const caret = trigger.querySelector(".dn-base-ui-select-caret")!;
      expect(iconColor(caret)).toBe(
        props.emphasis || props.disabled ? "currentColor" : stepped,
      );

      expect(declaration(caret, "width")).toBe("0.75rem");
      expect(declaration(caret, "height")).toBe("0.75rem");
      rerender(
        <Select
          items={[{ value: "one", label: "One" }]}
          value="one"
          icon={<svg data-testid="custom" width="24" height="24" />}
          {...props}
        />,
      );
      const custom = screen.getByTestId("custom");
      expect(iconColor(custom)).toBe("currentColor");
      expect(declaration(custom, "width")).toBe("");
      expect(custom.getAttribute("width")).toBe("24");
    },
  );

  it("preserves the larger Pagination icons and primary/disabled exceptions", () => {
    const { rerender } = render(
      <Pagination page={1} totalPages={3} onPageChange={vi.fn()} />,
    );
    const previous = screen.getByRole("button", { name: "Previous page" });
    const next = screen.getByRole("button", { name: "Next page" });
    expect(iconColor(previous.querySelector("svg")!)).toBe("currentColor");
    expect(iconColor(next.querySelector("svg")!)).toBe(stepped);
    const icon = next.querySelector("svg")!;
    expect(iconColor(icon)).toBe(supporting);
    expect(declaration(icon, "width")).toBe("");
    expect(icon.getAttribute("width")).toBe("16");
    expect(icon.getAttribute("height")).toBe("16");
    rerender(
      <Pagination
        emphasis="primary"
        page={2}
        totalPages={3}
        onPageChange={vi.fn()}
      />,
    );
    expect(
      iconColor(
        screen.getByRole("button", { name: "Next page" }).querySelector("svg")!,
      ),
    ).toBe("currentColor");
  });
});
