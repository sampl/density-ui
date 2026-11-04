import { fireEvent, render, waitFor } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ScrollArea, setDensityDebugMode } from "../../index";

describe("ScrollArea", () => {
  it("hides scrollbars until hover by default", () => {
    const { getByText } = render(<ScrollArea>Scrollable content</ScrollArea>);

    expect(
      getByText("Scrollable content").closest(
        ".dn-base-ui-scroll-area-scrollbar-hover",
      ),
    ).not.toBeNull();
  });

  it("keeps scrollbars visible when requested", () => {
    const { getByText } = render(
      <ScrollArea scrollbarVisibility="always">Scrollable content</ScrollArea>,
    );

    expect(
      getByText("Scrollable content").closest(
        ".dn-base-ui-scroll-area-scrollbar-always",
      ),
    ).not.toBeNull();
  });

  it("outlines both scrollbars only in debug mode", async () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/ScrollArea/ScrollArea.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { container, getByText } = render(
        <ScrollArea orientation="both" scrollbarVisibility="always">
          <div>Scrollable content</div>
        </ScrollArea>,
      );
      const viewport = getByText("Scrollable content").closest(
        ".dn-base-ui-scroll-area-viewport",
      )!;
      Object.defineProperties(viewport, {
        clientHeight: { configurable: true, value: 100 },
        clientWidth: { configurable: true, value: 100 },
        getAnimations: { configurable: true, value: () => [] },
        scrollHeight: { configurable: true, value: 400 },
        scrollWidth: { configurable: true, value: 400 },
      });
      fireEvent.scroll(viewport);

      const scrollbars = await waitFor(() => {
        const elements = container.querySelectorAll(
          ".dn-base-ui-scroll-area-scrollbar",
        );
        expect(elements).toHaveLength(2);
        return [...elements];
      });
      expect(
        scrollbars.map((bar) => bar.getAttribute("data-orientation")),
      ).toEqual(["vertical", "horizontal"]);
      const outline = "1px solid var(--dn-color-debug)";
      for (const bar of scrollbars) {
        expect(getComputedStyle(bar).outline).not.toBe(outline);
      }
      setDensityDebugMode(true);
      for (const bar of scrollbars) {
        expect(getComputedStyle(bar).outline).toBe(outline);
        expect(getComputedStyle(bar).outlineOffset).toBe("-1px");
      }
      setDensityDebugMode(false);
      for (const bar of scrollbars) {
        expect(getComputedStyle(bar).outline).not.toBe(outline);
      }
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("anchors the viewport to the bottom when requested", async () => {
    const { getByText } = render(
      <ScrollArea scrollAnchor="bottom">
        <div>Scrollable content</div>
      </ScrollArea>,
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
  });

  it("applies the standalone chevron treatment to the return action", async () => {
    const { getByRole, getByText } = render(
      <ScrollArea showReturnToBottom>
        <div>Scrollable content</div>
      </ScrollArea>,
    );
    const viewport = getByText("Scrollable content").closest(
      ".dn-base-ui-scroll-area-viewport",
    ) as HTMLDivElement;

    Object.defineProperties(viewport, {
      clientHeight: { configurable: true, value: 100 },
      getAnimations: { configurable: true, value: () => [] },
      scrollHeight: { configurable: true, value: 400 },
    });
    fireEvent.scroll(viewport);

    await waitFor(() => {
      expect(
        getByRole("button", { name: "Return to bottom" }).querySelector(
          "svg.dn-base-ui-standalone-chevron",
        ),
      ).not.toBeNull();
    });
  });
});
