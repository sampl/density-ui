import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScrollArea } from "./index";

describe("ScrollArea", () => {
  it("hides scrollbars until hover by default", () => {
    const { getByText } = render(
      <ScrollArea>Scrollable content</ScrollArea>,
    );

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
});
