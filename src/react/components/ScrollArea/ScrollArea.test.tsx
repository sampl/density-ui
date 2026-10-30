import { render, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScrollArea } from "../../index";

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
});
