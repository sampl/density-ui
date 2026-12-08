// @vitest-environment jsdom
// cspell:ignore unstub
import "../../../../src/react/test/setup";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import VideoEditorExample from "./VideoEditorExample";

test("the workspace and footer meet at the footer's single top border", () => {
  render(<VideoEditorExample />);
  const workspace = screen.getByRole("region", { name: "Editing workspace" });
  const content = workspace.parentElement!;
  expect(content.getAttribute("data-dn-border")).toBe(
    "block-start inline-start inline-end",
  );
  expect(content.getAttribute("data-dn-padding")).toBe("none");
  expect(content.parentElement?.getAttribute("data-dn-padding")).toBe("none");
  const footer = screen.getByRole("contentinfo", { name: "Editor status" });
  expect(content.nextElementSibling).toBe(footer);
  expect(footer.getAttribute("data-dn-border")).toBe("block-start");
  expect(
    within(content).getByRole("region", { name: "Editing timeline" }),
  ).toBeTruthy();
  expect(
    content.contains(screen.getByRole("group", { name: "Window toolbar" })),
  ).toBe(false);
});

test("selecting footage cues its first frame in the monitor and transport", () => {
  render(<VideoEditorExample />);
  const clip = screen.getByRole("button", { name: "Select River crossing" });
  fireEvent.click(clip);
  expect(clip.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByLabelText("Program timecode").textContent).toBe(
    "00:00:25:00",
  );
  expect(screen.getByLabelText("Video preview").getAttribute("poster")).toBe(
    clip.querySelector("img")?.getAttribute("src"),
  );
  fireEvent.click(screen.getByRole("button", { name: "Fast-forward" }));
  expect(
    screen
      .getByRole("button", { name: "Select Glacier lagoon" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});

test("source footage previews beside the same playhead and Play returns to the sequence", () => {
  render(<VideoEditorExample />);
  const monitor = screen.getByLabelText("Video preview");
  const counter = screen.getByLabelText("Program timecode");
  const timelinePoster = monitor.getAttribute("poster");
  const initialTime = counter.textContent;
  const source = screen.getByRole("button", {
    name: "Select Clifftop lighthouse",
  });
  fireEvent.click(source);
  expect(monitor.getAttribute("poster")).toBe(
    source.querySelector("img")?.getAttribute("src"),
  );
  expect(monitor.getAttribute("poster")).not.toBe(timelinePoster);
  expect(counter.textContent).toBe(initialTime);
  fireEvent.click(screen.getByRole("button", { name: "Play" }));
  expect(monitor.getAttribute("poster")).toBe(timelinePoster);
  expect(
    screen.getByRole("button", { name: "Pause", pressed: true }),
  ).toBeTruthy();
});

test("preview playback advances the frame counter and holds it when paused", () => {
  vi.useFakeTimers({
    toFake: ["setTimeout", "clearTimeout", "performance"],
  });
  // The shared animation mock omits timestamps; the transport uses the elapsed frame time.
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
    window.setTimeout(() => callback(performance.now()), 16),
  );
  try {
    render(<VideoEditorExample />);
    const counter = screen.getByLabelText("Program timecode");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => vi.advanceTimersByTime(1024));
    expect(counter.textContent).toBe("00:00:15:08");
    fireEvent.click(
      screen.getByRole("button", { name: "Pause", pressed: true }),
    );
    act(() => vi.advanceTimersByTime(1024));
    expect(counter.textContent).toBe("00:00:15:08");
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});

test("the project breadcrumb contains two buttons and marks the current project", async () => {
  const user = userEvent.setup();
  render(<VideoEditorExample />);
  const trail = within(
    screen.getByRole("navigation", { name: "Project breadcrumb" }),
  );
  const items = trail.getAllByRole("listitem");
  expect(items).toHaveLength(2);
  expect(trail.getByText("/").getAttribute("aria-hidden")).toBe("true");
  const projects = within(items[0]).getByRole("button", {
    name: "All projects",
  });
  expect(projects.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(projects.getAttribute("data-dn-appearance")).toBe("ghost");
  const project = within(items[1]).getByRole("button", {
    name: "Iceland road trip",
    current: "page",
  });
  expect(project.querySelector(".dn-base-ui-button-chevron")).toBeTruthy();
  expect(project.hasAttribute("aria-haspopup")).toBe(false);
  await user.click(project);
  expect(screen.queryByRole("menu")).toBeNull();
  expect(document.activeElement).toBe(project);
});

test("the fullscreen overlay is illustrative and keeps the workspace visible", async () => {
  const user = userEvent.setup();
  render(<VideoEditorExample />);
  const monitor = screen.getByRole("region", { name: "Program monitor" });
  const fullscreen = within(monitor).getByRole("button", {
    name: "Fullscreen",
  });
  expect(fullscreen.getAttribute("aria-disabled")).toBe("true");
  expect(fullscreen.closest('[data-dn-reveal-target="hover"]')).toBeTruthy();
  fullscreen.focus();
  expect(document.activeElement).toBe(fullscreen);
  await user.keyboard("{Enter}");
  fireEvent.click(fullscreen);
  expect(screen.getByRole("region", { name: "Editing timeline" })).toBeTruthy();
  expect(
    screen.getByRole("separator", { name: "Resize media browser" }),
  ).toBeTruthy();
});

test("the compact footer places saved status before the sequence format", () => {
  render(<VideoEditorExample />);
  const footer = screen.getByRole("contentinfo", { name: "Editor status" });
  expect(footer.getAttribute("data-dn-depth")).toBe("-2");
  expect(footer.getAttribute("data-dn-padding")).toBe("sm");
  expect(footer.getAttribute("data-dn-emphasis")).toBe("tertiary");
  for (const text of ["File saved", "16:9", "3840 × 2160", "24 fps"]) {
    const scope = within(footer).getByText(text).closest("[data-dn-emphasis]");
    expect(scope?.getAttribute("data-dn-emphasis")).toBe("tertiary");
  }
  expect(footer.getAttribute("data-dn-justify")).toBe("between");
  expect(footer.firstElementChild?.textContent).toBe("File saved");
  const check = footer.firstElementChild?.querySelector(
    'svg[aria-hidden="true"]',
  );
  expect(check?.closest("[data-dn-emphasis]")).toBe(footer);
  const format = within(footer).getByRole("group", { name: "Sequence format" });
  expect(format.getAttribute("data-dn-gap")).toBe("3xl");
  expect(Array.from(format.children, (item) => item.textContent)).toEqual([
    "16:9",
    "3840 × 2160",
    "24 fps",
  ]);
});

test("the horizontal divider resizes the timeline and restores both pane sizes", async () => {
  const key = "density-ui:example-pane-sizes:v1:video-editor";
  localStorage.setItem(key, JSON.stringify({ media: 360 }));
  try {
    const user = userEvent.setup();
    const editor = render(<VideoEditorExample />);
    const rail = screen.getByRole("separator", { name: "Resize timeline" });
    const timeline = document.getElementById(
      rail.getAttribute("aria-controls")!,
    );
    expect(rail.getAttribute("aria-orientation")).toBe("horizontal");
    expect(
      timeline?.contains(
        screen.getByRole("toolbar", { name: "Timeline tools" }),
      ),
    ).toBe(true);
    Object.defineProperty(rail.previousElementSibling, "offsetHeight", {
      value: 400,
    });
    Object.defineProperty(timeline, "offsetHeight", { value: 240 });
    rail.focus();
    await user.keyboard("{ArrowUp}");
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual({
      media: 360,
      timeline: 256,
    });

    editor.unmount();
    render(<VideoEditorExample />);
    const restored = screen.getByLabelText("Video editor example");
    expect(restored.style.getPropertyValue("--video-media-width")).toBe(
      "360px",
    );
    expect(restored.style.getPropertyValue("--video-timeline-height")).toBe(
      "256px",
    );
  } finally {
    localStorage.removeItem(key);
  }
});

test("the preview toolbar keeps display options outside its five square playback controls", () => {
  render(<VideoEditorExample />);
  const toolbar = within(
    screen.getByRole("group", { name: "Preview toolbar" }),
  );
  const playback = within(
    toolbar.getByRole("group", { name: "Preview transport controls" }),
  );
  const labels = (buttons: HTMLElement[]) =>
    buttons.map((button) => button.getAttribute("aria-label"));
  const transport = [
    "Go to beginning",
    "Rewind",
    "Play",
    "Fast-forward",
    "Go to end",
  ];
  expect(labels(playback.getAllByRole("button"))).toEqual(transport);
  for (const button of playback.getAllByRole("button")) {
    expect(button.hasAttribute("data-dn-toggle-square")).toBe(true);
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(button.getAttribute("data-dn-emphasis")).toBe(
      button.getAttribute("aria-label") === "Play" ? "secondary" : "tertiary",
    );
  }
  expect(
    toolbar
      .getByRole("group", { name: "Preview transport controls" })
      .getAttribute("data-dn-size"),
  ).toBe("lg");
  const stage = screen
    .getByLabelText("Video preview")
    .closest(".video-editor-program-stage");
  expect(
    screen.getByLabelText("Preview toolbar").getAttribute("data-dn-depth"),
  ).toBe(stage?.getAttribute("data-dn-depth"));
  expect(labels(toolbar.getAllByRole("button"))).toEqual([
    "Options",
    "Color palette",
    ...transport,
    "More options",
  ]);
  for (const label of ["Options", "Color palette", "More options"]) {
    const button = toolbar.getByRole("button", { name: label });
    expect(button.getAttribute("title")).toBe(label);
    expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
  }
});

test("the monitor jumps to sequence boundaries separately from navigating cuts", async () => {
  const user = userEvent.setup();
  render(<VideoEditorExample />);
  const monitor = within(
    screen.getByRole("region", { name: "Program monitor" }),
  );
  const transport = within(
    monitor.getByRole("group", { name: "Preview transport controls" }),
  );
  const counter = screen.getByLabelText("Program timecode");
  await user.click(transport.getByRole("button", { name: "Go to beginning" }));
  expect(counter.textContent).toBe("00:00:00:00");
  await user.click(transport.getByRole("button", { name: "Fast-forward" }));
  expect(counter.textContent).toBe("00:00:05:00");
  await user.click(transport.getByRole("button", { name: "Go to end" }));
  expect(counter.textContent).toBe("00:00:35:23");
  await user.click(transport.getByRole("button", { name: "Rewind" }));
  expect(counter.textContent).toBe("00:00:31:00");
  expect(transport.queryAllByRole("button", { pressed: true })).toHaveLength(0);
});

test("the window toolbar surrounds the project title with ghost actions", () => {
  render(<VideoEditorExample />);
  const toolbar = within(screen.getByRole("group", { name: "Window toolbar" }));
  const buttons = toolbar.getAllByRole("button");
  expect(
    buttons.map(
      (button) => button.getAttribute("aria-label") ?? button.textContent,
    ),
  ).toEqual([
    "Home",
    "Undo",
    "Redo",
    "All projects",
    "Iceland road trip",
    "Help",
    "Sidebar",
  ]);
  for (const button of buttons.filter((button) =>
    button.hasAttribute("aria-label"),
  )) {
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
  }
});
