// @vitest-environment jsdom
// cspell:ignore unstub
import "../../../../src/react/test/setup";
import {
  act,
  createEvent,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { VideoTimeline } from "./VideoTimeline";

afterEach(() => vi.unstubAllGlobals());

test("timeline ticks follow the logical lane width across preview scales", () => {
  let resize: ResizeObserverCallback | undefined;
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: ResizeObserverCallback) {
        resize = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  const onFrameChange = vi.fn();
  const { container } = render(<VideoTimeline onFrameChange={onFrameChange} />);
  const rulerSlot = container.querySelector(".video-time-ruler")!;
  vi.spyOn(rulerSlot, "getBoundingClientRect").mockReturnValue(
    new DOMRect(94, 30, 1056 * 0.66, 16),
  );

  function resizeLane(width: number) {
    act(() =>
      resize!(
        [{ contentRect: { width } } as ResizeObserverEntry],
        {} as ResizeObserver,
      ),
    );
  }

  resizeLane(1056);
  const ruler = screen.getByRole("group", { name: "Timeline time ruler" });
  expect(ruler.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(ruler.style.width).toBe("1056px");
  expect(within(ruler).getByText("00:05")).toBeTruthy();
  expect(ruler.querySelector('[data-value="5"]')?.getAttribute("x1")).toBe(
    String(5 / (36 / 1056)),
  );
  expect(ruler.querySelector('[data-value="35"]')).toBeTruthy();
  expect(within(ruler).queryByText("00:35")).toBeNull();
  resizeLane(368);
  expect(ruler.style.width).toBe("368px");
  expect(within(ruler).queryByText("00:05")).toBeNull();
  expect(within(ruler).getByText("00:10")).toBeTruthy();
  resizeLane(5400);
  expect(within(ruler).getByText("00:00.5")).toBeTruthy();
  expect(
    screen
      .getByRole("slider", { name: "Timeline playhead" })
      .getAttribute("aria-valuetext"),
  ).toBe("00:00:14:08");
  expect(onFrameChange).not.toHaveBeenCalled();
});

test("the toolbar splits a picture clip once and toggles a bookmark at the playhead", async () => {
  const user = userEvent.setup();
  render(<VideoTimeline onFrameChange={vi.fn()} />);
  const tools = within(screen.getByRole("toolbar", { name: "Timeline tools" }));
  const timing = within(screen.getByRole("group", { name: "Timeline timing" }));
  expect(timing.getByLabelText("Program timecode").textContent).toBe(
    "00:00:14:08",
  );
  expect(timing.getByLabelText("Sequence duration").textContent).toBe(
    "00:00:36:00",
  );
  expect(screen.queryByText(/^(A1|A2|V1|V2)$/)).toBeNull();
  for (const name of ["Titles", "Picture", "Voiceover", "Music"]) {
    expect(screen.getByText(name).getAttribute("data-dn-size")).toBe("xs");
  }
  for (const name of ["Split at playhead", "Add bookmark", "Cursor type"]) {
    expect(
      tools.getByRole("button", { name }).getAttribute("data-dn-size"),
    ).toBe("md");
  }
  const split = tools.getByRole("button", { name: "Split at playhead" });
  await user.click(split);
  expect(split.hasAttribute("disabled")).toBe(true);
  expect(
    screen.getByRole("button", { name: "Cue Ring road at 00:00:14:08" }),
  ).toBeTruthy();
  await user.click(tools.getByRole("button", { name: "Add bookmark" }));
  const remove = tools.getByRole("button", { name: "Remove bookmark" });
  expect(remove.getAttribute("aria-pressed")).toBe("true");
  await user.click(remove);
  expect(
    tools
      .getByRole("button", { name: "Add bookmark" })
      .getAttribute("aria-pressed"),
  ).toBe("false");
});

test("zoom anchors on the playhead and scrubbing uses the full scrolled filmstrip width", async () => {
  const user = userEvent.setup();
  const seek = vi.fn();
  const { container, rerender } = render(
    <VideoTimeline onFrameChange={seek} />,
  );
  const viewport = container.querySelector(
    ".video-track-viewport",
  ) as HTMLElement;
  const rail = container.querySelector(".video-track-label")!;
  Object.defineProperty(viewport, "clientWidth", { value: 900 });
  Object.defineProperty(rail, "offsetWidth", { value: 100 });
  await user.click(screen.getByRole("button", { name: "Zoom in" }));
  const zoom = screen.getByRole("slider", {
    name: "Timeline zoom",
  }) as HTMLInputElement;
  expect(zoom.value).toBe("125");
  const percentage = screen.getByLabelText("Timeline zoom percentage");
  expect(percentage.textContent).toBe("125%");
  expect(percentage.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(viewport.scrollLeft).toBeCloseTo((200 * 344) / 864);
  const cursor = screen.getByRole("button", { name: "Cursor type" });
  expect(cursor.hasAttribute("aria-haspopup")).toBe(false);
  await user.click(cursor);
  expect(screen.queryByRole("menu")).toBeNull();
  const picture = screen.getByRole("group", { name: "Picture clips" });
  // At 125% zoom in a 66% preview the 800px lane spans 660 physical pixels.
  const left = 66 - viewport.scrollLeft * 0.66;
  vi.spyOn(picture, "getBoundingClientRect").mockReturnValue(
    new DOMRect(left, 50, 660, 60),
  );
  picture.setPointerCapture = vi.fn();
  const press = createEvent.pointerDown(picture, {
    clientX: left + 330,
    button: 0,
  });
  Object.defineProperty(press, "isPrimary", { value: true });
  fireEvent(picture, press);
  expect(seek).toHaveBeenLastCalledWith(432);
  expect(
    within(picture).getByRole("button", { name: "Cue Ring road" }),
  ).toBeTruthy();
  rerender(<VideoTimeline frame={863} onFrameChange={seek} />);
  expect(viewport.scrollLeft).toBeCloseTo((1000 * 863) / 864 - 800 + 1);
});
