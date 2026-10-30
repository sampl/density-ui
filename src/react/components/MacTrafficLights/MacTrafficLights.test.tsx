import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MacTrafficLights } from "../../index";

describe("MacTrafficLights", () => {
  it("renders gray traffic lights while preserving button semantics", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(<MacTrafficLights onClose={onClose} variant="gray" />);

    const group = screen.getByRole("group", { name: "Window controls" });
    const close = screen.getByRole("button", { name: "Close" });
    const minimize = screen.getByRole("button", { name: "Minimize" });
    const zoom = screen.getByRole("button", { name: "Zoom" });

    expect(group.className).toContain("dn-base-ui-mac-traffic-lights");
    expect(close.className).toContain("dn-base-ui-mac-traffic-light");
    expect(group.getAttribute("data-dn-mac-traffic-lights-variant")).toBe(
      "gray",
    );
    expect(close.getAttribute("data-dn-mac-traffic-light")).toBe("close");
    expect(close.getAttribute("data-dn-mac-traffic-light-variant")).toBe(
      "gray",
    );
    expect(minimize.getAttribute("data-dn-mac-traffic-light-variant")).toBe(
      "gray",
    );
    expect(zoom.getAttribute("data-dn-mac-traffic-light-variant")).toBe("gray");

    await user.click(close);

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
