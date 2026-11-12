import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Toolbar } from "../../index";

describe("Toolbar", () => {
  it("renders the default horizontal three-slot layout", () => {
    render(
      <Toolbar
        aria-label="Document actions"
        childrenEnd="End tools"
        childrenMiddle="Middle tools"
        childrenStart="Start tools"
      />,
    );

    const toolbar = screen.getByLabelText("Document actions");
    expect(toolbar.hasAttribute("data-dn-depth")).toBe(false);
    expect(toolbar.getAttribute("data-dn-border")).toBe("none");
    expect(toolbar.hasAttribute("data-dn-size")).toBe(false);
    expect(toolbar.getAttribute("aria-label")).toBe("Document actions");
    expect(toolbar.getAttribute("data-dn-padding")).toBeNull();
    expect(toolbar.getAttribute("data-dn-layout")).toBe("grid");
    expect(toolbar.style.padding).toBe("");
    expect(toolbar.style.gridTemplateColumns).toBe("1fr auto 1fr");
    expect(toolbar.style.gridTemplateRows).toBe("");

    const slots = Array.from(toolbar?.children ?? []);
    expect(slots.map((slot) => slot.textContent)).toEqual([
      "Start tools",
      "Middle tools",
      "End tools",
    ]);
    expect((slots[0] as HTMLElement).style.justifySelf).toBe("start");
    expect((slots[1] as HTMLElement).style.justifySelf).toBe("center");
    expect((slots[2] as HTMLElement).style.justifySelf).toBe("end");
  });

  it("renders vertical slots as top, middle, and bottom", () => {
    render(
      <Toolbar
        childrenEnd="Bottom tools"
        childrenMiddle="Middle tools"
        childrenStart="Top tools"
        orientation="vertical"
      />,
    );

    const toolbar = screen
      .getByText("Middle tools")
      .closest("[data-dn-border]");
    expect(toolbar?.hasAttribute("data-dn-depth")).toBe(false);
    expect((toolbar as HTMLElement | null)?.style.gridTemplateColumns).toBe("");
    expect((toolbar as HTMLElement | null)?.style.gridTemplateRows).toBe(
      "1fr auto 1fr",
    );

    const slots = Array.from(toolbar?.children ?? []);
    expect(slots.map((slot) => slot.textContent)).toEqual([
      "Top tools",
      "Middle tools",
      "Bottom tools",
    ]);
    expect((slots[0] as HTMLElement).style.alignSelf).toBe("start");
    expect((slots[1] as HTMLElement).style.alignSelf).toBe("center");
    expect((slots[2] as HTMLElement).style.alignSelf).toBe("end");
  });

  it("supports explicit Density layout props and ref forwarding", () => {
    const toolbarRef = React.createRef<HTMLDivElement>();
    const { container } = render(
      <Toolbar
        border="border"
        depth={-2}
        padding={false}
        ref={toolbarRef}
        size="lg"
      />,
    );

    const toolbar = container.firstElementChild as HTMLElement;
    expect(toolbarRef.current).toBe(toolbar);
    expect(toolbar.getAttribute("data-dn-depth")).toBe("-2");
    expect(toolbar.getAttribute("data-dn-border")).toBe("border");
    expect(toolbar.getAttribute("data-dn-padding")).toBe("false");
    expect(toolbar.getAttribute("data-dn-size")).toBe("lg");
    expect(toolbar.style.padding).toBe("");
  });

  it("allows caller padding while retaining the toolbar grid", () => {
    render(
      <Toolbar
        aria-label="Document actions"
        childrenMiddle="Middle tools"
        style={{ gridTemplateColumns: "1fr", padding: "4px", width: "50%" }}
      />,
    );

    const toolbar = screen.getByLabelText("Document actions");
    expect(toolbar.style.padding).toBe("4px");
    expect(toolbar.style.gridTemplateColumns).toBe("1fr auto 1fr");
    expect(toolbar.style.width).toBe("100%");
    expect(screen.getByText("Middle tools").style.gridColumn).toBe("2");
  });

  it("accepts View's border edges", () => {
    render(
      <Toolbar aria-label="Actions" border={["block-end", "inline-start"]} />,
    );

    expect(
      screen.getByLabelText("Actions").getAttribute("data-dn-border"),
    ).toBe("block-end inline-start");
  });

  it("does not introduce a depth scope inside an emphasis scope", () => {
    render(
      <div data-dn-emphasis="tertiary">
        <Toolbar aria-label="Status bar" childrenMiddle="Status content" />
      </div>,
    );

    const toolbar = screen.getByLabelText("Status bar");
    const emphasisScope = toolbar.closest("[data-dn-emphasis]");

    expect(emphasisScope?.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(toolbar.hasAttribute("data-dn-depth")).toBe(false);
  });
});
