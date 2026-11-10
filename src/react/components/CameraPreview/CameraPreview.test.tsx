import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CameraPreview } from "./CameraPreview";

function pointerMove(
  viewport: Element,
  x: number,
  y: number,
  pointerType = "mouse",
) {
  const event = new MouseEvent("pointermove", {
    bubbles: true,
    clientX: x,
    clientY: y,
  });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  fireEvent(viewport, event);
}

describe("CameraPreview", () => {
  it("layers the caption over caller-owned media with no actions by default", () => {
    render(
      <CameraPreview
        id="navigation-camera"
        image={<svg role="img" aria-label="Tracks" />}
        title="Navigation camera"
        subtitle="Archive still"
        childrenStart={<span>Leading content</span>}
      />,
    );

    const image = screen.getByRole("img", { name: "Tracks" });
    const title = screen.getByText("Navigation camera");
    expect(image.closest("#navigation-camera")?.contains(title)).toBe(true);
    expect(
      title.closest(".dn-base-ui-camera-preview-caption")?.parentElement,
    ).toBe(image.parentElement?.parentElement);
    expect(title.compareDocumentPosition(image)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    const subtitle = screen.getByText("Archive still");
    expect(title.parentElement).toBe(subtitle.parentElement);
    expect(title.compareDocumentPosition(subtitle)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(
      screen.getByText("Leading content").compareDocumentPosition(title),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("group", { name: "Media controls" })).toBeNull();
  });

  it("renders and activates a caller-owned action at the end of the caption", () => {
    const onSettings = vi.fn();
    render(
      <CameraPreview
        image={<img src="/field.jpg" alt="Field" />}
        title="Field camera"
        childrenEnd={
          <button type="button" onClick={onSettings}>
            Camera settings
          </button>
        }
      />,
    );

    const button = screen.getByRole("button", { name: "Camera settings" });
    expect(
      screen
        .getByText("Field camera")
        .closest(".dn-base-ui-camera-preview-caption")
        ?.contains(button),
    ).toBe(true);
    expect(
      screen.getByText("Field camera").compareDocumentPosition(button),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    fireEvent.click(button);
    expect(onSettings).toHaveBeenCalledOnce();
  });

  it("requests playback changes without changing the controlled playing state", () => {
    const onPlayingChange = vi.fn();
    const onRewind = vi.fn();
    const onFastForward = vi.fn();
    const preview = (playing?: boolean) => (
      <CameraPreview
        image={<img src="/field.jpg" alt="Field" />}
        title="Field camera"
        showMediaControls
        playing={playing}
        onPlayingChange={onPlayingChange}
        onRewind={onRewind}
        onFastForward={onFastForward}
      />
    );

    const { rerender } = render(preview());
    const controls = within(
      screen.getByRole("group", { name: "Media controls" }),
    );
    fireEvent.click(controls.getByRole("button", { name: "Rewind" }));
    fireEvent.click(controls.getByRole("button", { name: "Play" }));
    fireEvent.click(controls.getByRole("button", { name: "Fast forward" }));
    expect(onRewind).toHaveBeenCalledOnce();
    expect(onFastForward).toHaveBeenCalledOnce();
    expect(onPlayingChange).toHaveBeenCalledOnce();
    expect(onPlayingChange).toHaveBeenLastCalledWith(true);
    expect(controls.getByRole("button", { name: "Play" })).toBeTruthy();

    rerender(preview(true));
    fireEvent.click(controls.getByRole("button", { name: "Pause" }));
    expect(onPlayingChange).toHaveBeenLastCalledWith(false);
    expect(controls.getByRole("button", { name: "Pause" })).toBeTruthy();
  });

  it("keeps media controls without handlers disabled and does not pan while using them", () => {
    render(
      <CameraPreview
        image={<img src="/field.jpg" alt="Field" />}
        title="Field camera"
        showMediaControls
        zoomOnHover
      />,
    );
    const controls = screen.getByRole("group", { name: "Media controls" });
    const buttons = within(controls).getAllByRole("button");
    expect(buttons).toHaveLength(3);
    expect(buttons.every((button) => button.hasAttribute("disabled"))).toBe(
      true,
    );

    const image = screen.getByRole("img", { name: "Field" });
    const viewport = image.closest<HTMLElement>(
      ".dn-base-ui-camera-preview-viewport",
    )!;
    const bounds = vi.spyOn(viewport, "getBoundingClientRect");
    pointerMove(controls, 100, 50);
    expect(bounds).not.toHaveBeenCalled();
  });

  it("pans toward the pointer, resets on exit, and ignores touch", () => {
    render(
      <CameraPreview
        image={<img src="/field.jpg" alt="Field" />}
        title="Field camera"
        childrenEnd={<button type="button">Camera settings</button>}
        zoomOnHover
      />,
    );

    const image = screen.getByRole("img", { name: "Field" });
    const viewport = image.closest<HTMLElement>(
      ".dn-base-ui-camera-preview-viewport",
    )!;
    const imageLayer = image.parentElement!;
    const bounds = vi.spyOn(viewport, "getBoundingClientRect");
    bounds.mockReturnValue({
      left: 10,
      top: 20,
      width: 0,
      height: 100,
    } as DOMRect);
    pointerMove(viewport, 160, 45);
    expect(imageLayer.hasAttribute("data-zoomed")).toBe(false);

    bounds.mockReturnValue({
      left: 10,
      top: 20,
      width: 200,
      height: 100,
    } as DOMRect);

    pointerMove(viewport, 160, 45, "touch");
    expect(imageLayer.hasAttribute("data-zoomed")).toBe(false);
    pointerMove(viewport, 160, 45);
    expect(imageLayer.hasAttribute("data-zoomed")).toBe(true);
    expect(imageLayer.style.transformOrigin).toBe("75% 25%");
    pointerMove(viewport, 300, 0);
    expect(imageLayer.style.transformOrigin).toBe("100% 0%");
    expect(
      imageLayer.contains(
        screen.getByRole("button", { name: "Camera settings" }),
      ),
    ).toBe(false);

    fireEvent.pointerLeave(viewport);
    expect(imageLayer.hasAttribute("data-zoomed")).toBe(false);
    expect(imageLayer.style.transformOrigin).toBe("");
  });

  it("tracks pointer movement only while hover zoom is enabled", () => {
    const preview = (zoomOnHover?: boolean) => (
      <CameraPreview
        image={<img src="/field.jpg" alt="Field" />}
        title="Field camera"
        zoomOnHover={zoomOnHover}
      />
    );
    const { rerender } = render(preview());
    const image = screen.getByRole("img", { name: "Field" });
    const imageLayer = image.parentElement!;
    const viewport = image.closest<HTMLElement>(
      ".dn-base-ui-camera-preview-viewport",
    )!;
    const bounds = vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 100,
    } as DOMRect);

    pointerMove(viewport, 100, 50);
    expect(bounds).not.toHaveBeenCalled();

    rerender(preview(true));
    pointerMove(viewport, 100, 50);
    expect(imageLayer.hasAttribute("data-zoomed")).toBe(true);

    rerender(preview(false));
    expect(imageLayer.hasAttribute("data-zoomed")).toBe(false);
    expect(imageLayer.style.transformOrigin).toBe("");
    bounds.mockClear();
    pointerMove(viewport, 100, 50);
    expect(bounds).not.toHaveBeenCalled();
  });
});
