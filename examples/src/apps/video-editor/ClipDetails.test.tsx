// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { VideoMediaPool } from "./VideoMediaPool";
import { VideoTimeline } from "./VideoTimeline";
import { activeShot } from "./editSequence";

test("footage details appear on hover and stay out of the resting media pool", async () => {
  const user = userEvent.setup();
  render(
    <VideoMediaPool
      id="test-media-pool"
      selectedId="road"
      onSelect={vi.fn()}
      onPreviewSource={vi.fn()}
      onResizeSidebar={vi.fn()}
    />,
  );
  expect(screen.queryByText(activeShot.fileName)).toBeNull();
  const shot = screen.getByRole("button", { name: "Select Ring road" });
  await user.hover(shot);
  const details = await screen.findByRole("tooltip");
  expect(shot.getAttribute("aria-describedby")).toContain(details.id);
  expect(details.textContent).toContain(activeShot.fileName);
  expect(details.textContent).toContain("3840 × 2160");
});

test("picture clips expose their source details on focus and cue the first frame on activation", async () => {
  const user = userEvent.setup();
  const onSeek = vi.fn();
  render(<VideoTimeline onFrameChange={onSeek} />);
  const first = screen.getByRole("button", { name: "Cue Highland pass" });
  act(() => first.focus());
  expect(document.activeElement).toBe(first);
  const details = await screen.findByRole("tooltip");
  expect(first.getAttribute("aria-describedby")).toContain(details.id);
  expect(details.textContent).toContain("A001_C012.mov");
  await user.keyboard("{Enter}");
  expect(onSeek).toHaveBeenCalledWith(0);
  fireEvent.change(screen.getByRole("slider", { name: "Timeline playhead" }), {
    target: { value: "180" },
  });
  expect(onSeek).toHaveBeenLastCalledWith(180);
});
