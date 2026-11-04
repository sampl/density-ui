import { readFileSync } from "node:fs";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ListItem, type ListItemProps } from "../../index";

const listItemStyles = readFileSync(
  "./src/react/components/ListItem/ListItem.css",
  "utf8",
);

describe("ListItem", () => {
  it("steps down standalone icons in both slots", () => {
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item-start > svg,\s*\.dn-base-ui-list-item-end > svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each(["disabled", "data-disabled"])(
    "keeps %s subtitle text in the disabled foreground",
    (attribute) => {
      render(
        <ListItem
          title="Unavailable"
          subtitle="Try again later"
          {...(attribute === "disabled"
            ? { disabled: true }
            : { "data-disabled": "" })}
        />,
      );
      const subtitle = screen.getByText("Try again later");
      expect(subtitle.hasAttribute("data-dn-emphasis")).toBe(false);
      expect(listItemStyles).toMatch(
        /\.dn-base-ui-list-item:is\(:disabled, \[data-disabled\]\)\s*\{[^}]*--dn-color-text-step-down: var\(--dn-clickable-foreground\);/s,
      );
    },
  );

  it("uses contextual lower-contrast supporting text without a nested emphasis scope", () => {
    const styles = readFileSync(
      "./src/react/components/ListItem/ListItem.css",
      "utf8",
    );
    expect(styles).not.toMatch(
      /\.dn-base-ui-list-item-title,\s*\.dn-base-ui-list-item-subtitle\s*\{[^}]*color:/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-list-item-subtitle\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each([false, true])(
    "keeps its title, subtitle, and native click behavior with a leading icon: %s",
    (leading) => {
      const onClick = vi.fn();
      render(
        <ListItem
          childrenStart={
            leading ? <span aria-hidden="true">!</span> : undefined
          }
          childrenEnd={<span aria-hidden="true">→</span>}
          title="A long saved query for the customer records in this workspace"
          subtitle="Updated today"
          onClick={onClick}
        />,
      );

      const row = screen.getByRole("button", {
        name: "A long saved query for the customer records in this workspace Updated today",
      });
      expect(row.tagName).toBe("BUTTON");
      fireEvent.click(row);
      expect(onClick).toHaveBeenCalledOnce();
      expect(screen.getByText("Updated today")).toBeTruthy();
    },
  );

  it("limits typed emphasis props to ghost treatments", () => {
    expectTypeOf<ListItemProps["emphasis"]>().toEqualTypeOf<
      "ghost-primary" | "ghost-secondary" | "ghost-tertiary" | undefined
    >();
  });

  it("sets explicit presentation props without leaking them to the DOM", () => {
    render(
      <ListItem title="Scoped row" emphasis="ghost-secondary" depth="4" />,
    );

    const item = screen.getByRole("button", { name: "Scoped row" });
    expect(item.getAttribute("data-dn-emphasis")).toBe("ghost-secondary");
    expect(item.getAttribute("data-dn-depth")).toBe("4");
    expect(item.hasAttribute("emphasis")).toBe(false);
    expect(item.hasAttribute("depth")).toBe(false);
  });

  it("preserves legacy presentation attributes when their props are omitted", () => {
    render(
      <ListItem
        title="Legacy row"
        data-dn-emphasis="secondary"
        data-dn-depth="3"
      />,
    );

    const item = screen.getByRole("button", { name: "Legacy row" });
    expect(item.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(item.getAttribute("data-dn-depth")).toBe("3");
  });

  it("prefers explicit presentation props over legacy attributes", () => {
    render(
      <ListItem
        title="Explicit row"
        emphasis="ghost-tertiary"
        depth="4"
        data-dn-emphasis="secondary"
        data-dn-depth="3"
      />,
    );

    const item = screen.getByRole("button", { name: "Explicit row" });
    expect(item.getAttribute("data-dn-emphasis")).toBe("ghost-tertiary");
    expect(item.getAttribute("data-dn-depth")).toBe("4");
  });

  it("renders a button-like clickable row with the default ghost-primary presentation", () => {
    render(<ListItem title="Default row" />);

    const item = screen.getByRole("button", { name: "Default row" });

    expect(item.tagName).toBe("BUTTON");
    expect(item.getAttribute("data-dn-clickable")).toBe("");
    expect(item.getAttribute("data-dn-emphasis")).toBe("ghost-primary");
    expect(item.getAttribute("data-dn-radius")).toBe("sm");
    expect(item.hasAttribute("data-dn-depth")).toBe(false);
  });

  it("renders ListItem with title, subtitle, slots, and Density attributes", () => {
    render(
      <ListItem
        title="Database cluster"
        subtitle="Primary region"
        childrenStart={<span aria-label="Start slot">S</span>}
        childrenEnd={<span aria-label="End slot">E</span>}
        active
        size="lg"
      />,
    );

    const item = screen.getByRole("button", {
      name: "Start slot Database cluster Primary region End slot",
    });
    expect(item.hasAttribute("data-dn-clickable")).toBe(true);
    expect(item.getAttribute("data-dn-radius")).toBe("sm");
    expect(item.getAttribute("data-dn-emphasis")).toBe("ghost-primary");
    expect(item.getAttribute("data-dn-active")).toBe("");
    expect(item.getAttribute("data-dn-size")).toBe("lg");
    expect(item.classList.contains("dn-base-ui-list-item-has-subtitle")).toBe(
      true,
    );
    const title = screen.getByText("Database cluster");
    const subtitle = screen.getByText("Primary region");
    expect(title.hasAttribute("data-dn-size")).toBe(false);
    expect(subtitle.classList.contains("dn-base-ui-list-item-subtitle")).toBe(
      true,
    );
    expect(subtitle.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(subtitle.hasAttribute("data-dn-size")).toBe(false);
  });

  it("uses relative subtitle typography without creating a nested size scope", () => {
    const sizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;
    render(
      <>
        {sizes.map((size) => (
          <ListItem
            key={size}
            title={`${size} title`}
            subtitle={`${size} subtitle`}
            size={size}
          />
        ))}
      </>,
    );

    for (const size of sizes) {
      expect(
        screen.getByText(`${size} title`).hasAttribute("data-dn-size"),
      ).toBe(false);
      expect(
        screen.getByText(`${size} subtitle`).hasAttribute("data-dn-size"),
      ).toBe(false);
    }
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item-subtitle\s*\{[^}]*font-size:\s*var\(--dn-size-step-down-font\);[^}]*line-height:\s*var\(--dn-size-step-down-line\);/s,
    );
  });

  it("keeps button-like padding in ListItem-owned geometry", () => {
    const listItemStyles = readFileSync(
      "./src/react/components/ListItem/ListItem.css",
      "utf8",
    );

    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item\s*\{[^}]*padding:\s*0\s+calc\(\s*var\(--dn-size-current-height\) \* 0\.3125 \* var\(--dn-padding-factor\)\s*\);/s,
    );
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item\[data-dn-padding="false"\]\s*\{[^}]*padding-inline:\s*0;/s,
    );
  });

  it("uses an explicit padding token when provided", () => {
    render(<ListItem title="Padded row" padding />);

    expect(
      screen
        .getByRole("button", { name: "Padded row" })
        .getAttribute("data-dn-padding"),
    ).toBeNull();
  });

  it("inherits a parent size scope while stepping subtitle typography down", () => {
    render(
      <div data-dn-size="lg">
        <ListItem title="Inherited title" subtitle="Inherited subtitle" />
      </div>,
    );

    const item = screen.getByRole("button", {
      name: "Inherited title Inherited subtitle",
    });
    const subtitle = screen.getByText("Inherited subtitle");

    expect(item.hasAttribute("data-dn-size")).toBe(false);
    expect(subtitle.hasAttribute("data-dn-size")).toBe(false);
  });

  it("lets explicit ListItem emphasis override the ghost-primary default", () => {
    render(<ListItem title="Explicit" data-dn-emphasis="secondary" />);

    expect(
      screen
        .getByRole("button", { name: "Explicit" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
  });

  it("uses a full-width row by default", () => {
    render(<ListItem title="Full-width row" />);

    const item = screen.getByRole("button", { name: "Full-width row" });

    expect(item.classList.contains("dn-base-ui-list-item")).toBe(true);
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*100%;/s,
    );
  });

  it("truncates text with an ellipsis before the trailing slot in a bounded row", () => {
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item\s*\{[^}]*min-width:\s*0;/s,
    );
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item-content\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\);/s,
    );
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item-title,\s*\.dn-base-ui-list-item-subtitle\s*\{[^}]*overflow:\s*hidden;[^}]*text-overflow:\s*ellipsis;[^}]*white-space:\s*nowrap;/s,
    );
  });

  it("always marks a ListItem as a behaviorally inert reveal host", () => {
    render(<ListItem title="Draft" />);

    expect(
      screen
        .getByRole("button", { name: "Draft" })
        .getAttribute("data-dn-reveal"),
    ).toBe("");
  });
});
