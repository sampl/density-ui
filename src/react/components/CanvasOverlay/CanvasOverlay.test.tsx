import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Canvas } from "../Canvas/Canvas";
import { CanvasOverlay } from "./CanvasOverlay";

describe("CanvasOverlay", () => {
  it("defaults to local medium padding on a solid surface in the top left", () => {
    render(<CanvasOverlay role="group" aria-label="Tools" />);
    const overlay = screen.getByRole("group", { name: "Tools" });

    expect(overlay.getAttribute("data-position")).toBe("top-left");
    expect(overlay.getAttribute("data-surface")).toBe("solid");
    expect(overlay.getAttribute("data-dn-padding")).toBe("md");
    expect(overlay.getAttribute("data-dn-border")).toBe("border");
    expect(overlay.getAttribute("data-dn-depth")).toBe("0");
    expect(overlay.getAttribute("data-dn-shadow")).toBe("sm");
  });

  it("uses the requested padding, anchor, and surface while leaving child controls interactive", () => {
    const onClick = vi.fn();
    render(
      <Canvas
        overlays={
          <CanvasOverlay
            aria-label="Tools"
            padding="lg"
            position="bottom"
            role="group"
            surface="translucent"
          >
            <button onClick={onClick} type="button">
              Zoom in
            </button>
          </CanvasOverlay>
        }
      />,
    );

    const overlay = screen.getByRole("group", { name: "Tools" });
    expect(overlay.getAttribute("data-position")).toBe("bottom");
    expect(overlay.getAttribute("data-surface")).toBe("translucent");
    expect(overlay.getAttribute("data-dn-padding")).toBe("lg");

    fireEvent.click(within(overlay).getByRole("button", { name: "Zoom in" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("removes surface styling while retaining the anchor and optional padding", () => {
    const { rerender } = render(
      <CanvasOverlay
        aria-label="Tools"
        position="bottom-right"
        role="group"
        surface="transparent"
      />,
    );
    const overlay = screen.getByRole("group", { name: "Tools" });

    expect(overlay.getAttribute("data-surface")).toBe("transparent");
    expect(overlay.getAttribute("data-position")).toBe("bottom-right");
    expect(overlay.getAttribute("data-dn-layout")).toBe("flex");
    expect(overlay.getAttribute("data-dn-padding")).toBe("md");
    expect(overlay.hasAttribute("data-dn-border")).toBe(false);
    expect(overlay.hasAttribute("data-dn-depth")).toBe(false);
    expect(overlay.hasAttribute("data-dn-shadow")).toBe(false);

    rerender(
      <CanvasOverlay
        aria-label="Tools"
        padding="lg"
        position="bottom-right"
        role="group"
        surface="transparent"
      />,
    );
    expect(overlay.getAttribute("data-dn-padding")).toBe("lg");
  });
});
