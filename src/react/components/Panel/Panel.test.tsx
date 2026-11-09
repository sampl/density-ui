import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { densityGaps } from "../../../core/index";
import { Panel } from "../../index";
import { vi } from "vitest";

describe("Panel", () => {
  it("reports dismissal only when dismissable", () => {
    const onDismiss = vi.fn();
    render(
      <Panel dismissable onDismiss={onDismiss}>
        Panel content
      </Panel>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("renders Panel Density layout contracts", () => {
    const { container } = render(
      <Panel border="border" depth={2} orientation="horizontal" size="xl">
        Panel content
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-depth")).toBe("2");
    expect(panel.getAttribute("data-dn-size")).toBe("xl");
    expect(panel.getAttribute("data-dn-padding")).toBeNull();
    expect(panel.getAttribute("data-dn-border")).toBe("border");
    expect(panel.style.boxShadow).toBe("");
  });

  it("renders an explicit flush layout without a border", () => {
    const { container } = render(
      <Panel border="none" padding={false}>
        Status content
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-padding")).toBe("false");
    expect(panel.getAttribute("data-dn-border")).toBe("none");
  });

  it("defaults to base depth 0", () => {
    const { container } = render(<Panel />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-depth")).toBe("0");
    expect(panel.hasAttribute("data-dn-size")).toBe(false);
    expect(panel.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(panel.getAttribute("data-dn-border")).toBe("none");
    expect(panel.style.width).toBe("100%");
  });

  it("allows callers to override View's default width", () => {
    const { container } = render(<Panel style={{ width: 120 }} />);

    expect((container.firstElementChild as HTMLElement).style.width).toBe(
      "120px",
    );
  });

  it("uses explicit size and emphasis as descendant presentation scopes", () => {
    const { container } = render(<Panel emphasis="primary" size="lg" />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-size")).toBe("lg");
    expect(panel.getAttribute("data-dn-emphasis")).toBe("primary");
  });

  it("uses a vertical orientation when explicitly requested", () => {
    const { container } = render(<Panel orientation="vertical" />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-orientation")).toBe("vertical");
  });

  it.each([true, false] as const)(
    "resolves %s padding independently from its size",
    (padding) => {
      const { container } = render(<Panel padding={padding} size="xs" />);

      const panel = container.firstElementChild as HTMLElement;
      expect(panel.getAttribute("data-dn-padding")).toBe(
        padding ? null : "false",
      );
    },
  );

  it.each(densityGaps)("renders an explicit %s gap", (gap) => {
    const { container } = render(<Panel gap={gap} />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-gap")).toBe(gap);
  });

  it("maps nativeTitle to the native div title attribute", () => {
    const { container } = render(<Panel nativeTitle="Project tooltip" />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("title")).toBe("Project tooltip");
  });

  it("uses ScrollArea for explicitly scrollable content", () => {
    const { getByText } = render(
      <Panel scroll style={{ height: 120 }}>
        Scrollable panel content
      </Panel>,
    );

    expect(
      getByText("Scrollable panel content").closest(
        ".dn-base-ui-scroll-area-scrollbar-hover",
      ),
    ).not.toBeNull();
  });

  it("can keep scrollbars visible", () => {
    const { getByText } = render(
      <Panel scroll scrollbarVisibility="always" style={{ height: 120 }}>
        Persistent scrollbar panel content
      </Panel>,
    );

    expect(
      getByText("Persistent scrollbar panel content").closest(
        ".dn-base-ui-scroll-area-scrollbar-always",
      ),
    ).not.toBeNull();
  });

  it("uses a horizontal ScrollArea in horizontal layouts", () => {
    const { getByText } = render(
      <Panel scroll orientation="horizontal" style={{ width: 120 }}>
        Horizontal scrollable content
      </Panel>,
    );

    expect(
      getByText("Horizontal scrollable content").closest(
        ".dn-base-ui-scroll-area-horizontal",
      ),
    ).not.toBeNull();
  });
});

describe("Panel scroll anchoring", () => {
  it("forwards bottom anchoring and the return action", async () => {
    const { getByText, getByRole } = render(
      <Panel scroll scrollAnchor="bottom" showReturnToBottom>
        Scrollable content
      </Panel>,
    );

    const viewport = getByText("Scrollable content").closest(
      ".dn-base-ui-scroll-area-viewport",
    ) as HTMLDivElement;

    Object.defineProperties(viewport, {
      clientHeight: { configurable: true, value: 100 },
      getAnimations: { configurable: true, value: () => [] },
      scrollHeight: { configurable: true, value: 400 },
    });

    await waitFor(() => {
      expect(viewport.scrollTop).toBe(400);
    });

    viewport.scrollTop = 0;
    fireEvent.scroll(viewport);

    const returnToBottom = await waitFor(() =>
      getByRole("button", { name: "Return to bottom" }),
    );
    fireEvent.click(returnToBottom);

    expect(viewport.scrollTop).toBe(400);
  });
});
