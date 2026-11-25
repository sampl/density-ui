import { readFileSync } from "node:fs";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ListRow, type ListRowProps } from "./ListRow";

const listItemStyles = readFileSync(
  "./src/react/components/List/ListRow.css",
  "utf8",
);

describe("ListRow", () => {
  it.each(["disabled", "data-disabled"])(
    "keeps %s subtitle text in the disabled foreground",
    (attribute) => {
      render(
        <ListRow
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
      "./src/react/components/List/ListRow.css",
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
        <ListRow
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

  it("supports the three shared emphasis tiers", () => {
    expectTypeOf<ListRowProps["emphasis"]>().toEqualTypeOf<
      "primary" | "secondary" | "tertiary" | undefined
    >();
    expectTypeOf<
      "appearance" extends keyof ListRowProps ? true : false
    >().toEqualTypeOf<false>();
  });

  it("sets explicit presentation props without leaking them to the DOM", () => {
    render(<ListRow title="Scoped row" emphasis="secondary" depth={0} />);

    const item = screen.getByRole("button", { name: "Scoped row" });
    expect(item.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(item.getAttribute("data-dn-depth")).toBe("0");
    expect(item.hasAttribute("emphasis")).toBe(false);
    expect(item.hasAttribute("depth")).toBe(false);
  });

  it("preserves legacy presentation attributes when their props are omitted", () => {
    render(
      <ListRow
        title="Legacy row"
        data-dn-emphasis="secondary"
        data-dn-depth="-1"
      />,
    );

    const item = screen.getByRole("button", { name: "Legacy row" });
    expect(item.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(item.getAttribute("data-dn-depth")).toBe("-1");
  });

  it("prefers explicit presentation props over legacy attributes", () => {
    render(
      <ListRow
        title="Explicit row"
        emphasis="tertiary"
        depth={0}
        data-dn-emphasis="secondary"
        data-dn-depth="-1"
      />,
    );

    const item = screen.getByRole("button", { name: "Explicit row" });
    expect(item.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(item.getAttribute("data-dn-depth")).toBe("0");
  });

  it("renders a button-like clickable row with the default primary presentation", () => {
    render(<ListRow title="Default row" />);

    const item = screen.getByRole("button", { name: "Default row" });

    expect(item.tagName).toBe("BUTTON");
    expect(item.getAttribute("data-dn-clickable")).toBe("");
    expect(item.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(item.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(item.getAttribute("data-dn-radius")).toBe("sm");
    expect(item.hasAttribute("data-dn-depth")).toBe(false);
  });

  it("renders ListRow with title, subtitle, slots, and Density attributes", () => {
    render(
      <ListRow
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
    expect(item.getAttribute("data-dn-emphasis")).toBe("primary");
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
          <ListRow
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
    for (const size of sizes) {
      expect(
        screen
          .getByText(`${size} subtitle`)
          .hasAttribute("data-dn-title-pair-subtitle"),
      ).toBe(true);
    }
  });

  it("keeps compact typography limited to paired labels", () => {
    render(<ListRow title="Single-line row" />);
    expect(
      screen
        .getByRole("button", { name: "Single-line row" })
        .classList.contains("dn-base-ui-list-item-has-subtitle"),
    ).toBe(false);
    const rootRule = listItemStyles
      .split(".dn-base-ui-list-item {")[1]
      .split("}")[0];
    expect(rootRule).toContain("min-height: var(--dn-size-current-height)");
    expect(rootRule).toContain("line-height: var(--dn-size-current-line)");
    const titleRule = listItemStyles
      .split(".dn-base-ui-list-item-title {")[1]
      .split("}")[0];
    expect(titleRule).not.toContain("line-height");
  });

  it("uses Core title-pair anatomy while retaining vertical row geometry", () => {
    render(<ListRow title="Title" subtitle="Subtitle" />);
    const pair = screen.getByText("Title").parentElement;
    expect(pair?.hasAttribute("data-dn-title-pair")).toBe(true);
    expect(pair?.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(
      screen.getByText("Title").hasAttribute("data-dn-title-pair-title"),
    ).toBe(true);
    expect(listItemStyles).toContain(
      "var(--dn-size-current-font) + var(--dn-size-step-down-font)",
    );
    expect(listItemStyles).toContain(
      "var(--dn-size-current-title-line) + 1px + 2px",
    );
  });

  it("does not reserve two-line height for horizontal pairs", () => {
    render(
      <ListRow
        title="Title"
        subtitle="Subtitle"
        textOrientation="horizontal"
      />,
    );
    expect(
      screen
        .getByRole("button")
        .classList.contains("dn-base-ui-list-item-text-horizontal"),
    ).toBe(true);
    expect(listItemStyles).toContain(
      ":not(.dn-base-ui-list-item-text-horizontal)",
    );
  });

  it("keeps button-like padding in ListRow-owned geometry", () => {
    const listItemStyles = readFileSync(
      "./src/react/components/List/ListRow.css",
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
    render(<ListRow title="Padded row" padding />);

    expect(
      screen
        .getByRole("button", { name: "Padded row" })
        .getAttribute("data-dn-padding"),
    ).toBeNull();
  });

  it("inherits a parent size scope while stepping subtitle typography down", () => {
    render(
      <div data-dn-size="lg">
        <ListRow title="Inherited title" subtitle="Inherited subtitle" />
      </div>,
    );

    const item = screen.getByRole("button", {
      name: "Inherited title Inherited subtitle",
    });
    const subtitle = screen.getByText("Inherited subtitle");

    expect(item.hasAttribute("data-dn-size")).toBe(false);
    expect(subtitle.hasAttribute("data-dn-size")).toBe(false);
  });

  it("lets explicit ListRow emphasis override the primary default", () => {
    render(<ListRow title="Explicit" data-dn-emphasis="secondary" />);

    expect(
      screen
        .getByRole("button", { name: "Explicit" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
  });

  it("uses a full-width row by default", () => {
    render(<ListRow title="Full-width row" />);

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
      /\.dn-base-ui-list-item-content\s*\{[^}]*flex:\s*1;[^}]*min-width:\s*0;/s,
    );
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item-title,\s*\.dn-base-ui-list-item-subtitle\s*\{[^}]*overflow:\s*hidden;[^}]*text-overflow:\s*ellipsis;[^}]*white-space:\s*nowrap;/s,
    );
  });

  it("always marks a ListRow as a behaviorally inert reveal host", () => {
    render(<ListRow title="Draft" />);

    expect(
      screen
        .getByRole("button", { name: "Draft" })
        .getAttribute("data-dn-reveal"),
    ).toBe("");
  });
});
