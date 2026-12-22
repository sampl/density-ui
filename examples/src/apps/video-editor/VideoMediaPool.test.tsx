// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { VideoMediaPool } from "./VideoMediaPool";

test("clip names use tertiary text without film icons in both media views", async () => {
  const user = userEvent.setup();
  render(
    <VideoMediaPool
      id="media"
      selectedId="road"
      onSelect={vi.fn()}
      onPreviewSource={vi.fn()}
      onResizeSidebar={vi.fn()}
    />,
  );

  for (const view of ["Thumbnail view", "List view"]) {
    await user.click(screen.getByRole("button", { name: view }));
    const clips = within(
      screen.getByRole("region", { name: "All footage" }),
    ).getAllByRole("button");
    expect(clips).toHaveLength(12);
    for (const clip of clips) {
      const caption = clip.querySelector(".video-editor-clip-caption");
      expect(caption?.querySelector("svg")).toBeNull();
      expect(
        caption?.querySelector('[data-dn-emphasis="tertiary"]'),
      ).toBeTruthy();
      expect(clip.querySelector(".video-editor-clip-length")).toBeTruthy();
    }
  }
  expect(
    screen.getByRole("tab", { name: "Media" }).querySelector("svg"),
  ).toBeTruthy();
});

test("source footage can be previewed separately from the six-shot sequence", async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  const onPreviewSource = vi.fn();
  render(
    <VideoMediaPool
      id="media"
      selectedId="road"
      onSelect={onSelect}
      onPreviewSource={onPreviewSource}
      onResizeSidebar={vi.fn()}
    />,
  );
  const folders = within(screen.getByLabelText("Project files"));
  expect(folders.getAllByRole("button")).toHaveLength(7);
  await user.click(folders.getByText("Coastal views"));
  await user.click(
    screen.getByRole("button", { name: "Select Clifftop lighthouse" }),
  );
  expect(onPreviewSource).toHaveBeenCalledWith(
    expect.objectContaining({ id: "lighthouse" }),
  );
  expect(onSelect).not.toHaveBeenCalled();
  await user.click(folders.getByText("Waterfalls"));
  expect(
    screen.getByRole("button", { name: "Select Falls in the mist" }),
  ).toBeTruthy();
  expect(
    screen.queryByRole("button", { name: "Select Clifftop lighthouse" }),
  ).toBeNull();
});

test("only Media has content and its folder and view survive tab changes", async () => {
  const user = userEvent.setup();
  render(
    <VideoMediaPool
      id="media"
      selectedId="road"
      onSelect={vi.fn()}
      onPreviewSource={vi.fn()}
      onResizeSidebar={vi.fn()}
    />,
  );
  const strip = screen.getByRole("tablist", { name: "Editing resources" });
  expect(strip.closest("[data-dn-depth]")?.getAttribute("data-dn-depth")).toBe(
    "0",
  );
  const resources = within(strip);
  expect(resources.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
    "Media",
    "Keyframes",
    "Titles",
    "Transitions",
    "Effects",
  ]);
  await user.click(
    within(screen.getByLabelText("Project files")).getByText("On the road"),
  );
  await user.click(screen.getByRole("button", { name: "List view" }));
  await user.click(resources.getByRole("tab", { name: "Media" }));
  for (const name of ["Keyframes", "Titles", "Transitions", "Effects"]) {
    await user.keyboard("{ArrowRight}{Enter}");
    expect(resources.getByRole("tab", { name, selected: true })).toBeTruthy();
    expect(screen.getByRole("tabpanel", { name }).hasChildNodes()).toBe(false);
  }
  await user.click(resources.getByRole("tab", { name: "Media" }));
  expect(screen.getByRole("region", { name: "On the road" })).toBeTruthy();
  expect(
    screen
      .getByRole("button", { name: "List view" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  expect(
    screen
      .getByRole("button", { name: "Select Ring road" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});

test("the full-height media divider resizes in layout pixels and hides with the sidebar", async () => {
  const user = userEvent.setup();
  const onResizeSidebar = vi.fn();
  render(
    <VideoMediaPool
      id="media"
      selectedId="road"
      onSelect={vi.fn()}
      onPreviewSource={vi.fn()}
      onResizeSidebar={onResizeSidebar}
    />,
  );
  const toolbar = screen.getByRole("toolbar", { name: "Footage controls" });
  for (const control of within(toolbar).getAllByRole("button")) {
    expect(control.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(control.getAttribute("data-dn-emphasis")).toBe("tertiary");
  }
  const column = toolbar.parentElement!;
  const rail = screen.getByRole("separator", { name: "Resize media sidebar" });
  expect(rail.previousElementSibling?.id).toBe(
    rail.getAttribute("aria-controls"),
  );
  expect(rail.nextElementSibling).toBe(column);
  Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
    value: 160,
  });
  Object.defineProperty(column, "offsetWidth", { value: 240 });
  Object.defineProperty(rail.parentElement, "offsetWidth", { value: 401 });
  vi.spyOn(rail.parentElement!, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 200.5, 150),
  );
  fireEvent.pointerDown(rail, { pointerId: 1, button: 0, clientX: 80 });
  fireEvent.pointerMove(rail, { pointerId: 1, clientX: 100 });
  fireEvent.pointerUp(rail, { pointerId: 1 });
  expect(onResizeSidebar).toHaveBeenLastCalledWith(200);
  fireEvent.keyDown(rail, { key: "End" });
  expect(onResizeSidebar).toHaveBeenLastCalledWith(288);
  fireEvent.keyDown(rail, { key: "Home" });
  expect(onResizeSidebar).toHaveBeenLastCalledWith(112);
  expect(
    within(column).getByRole("button", { name: "Select Ring road" }),
  ).toBeTruthy();
  expect(within(column).queryByLabelText("Project files")).toBeNull();
  expect(screen.getByLabelText("Project files")).toBeTruthy();
  await user.click(
    within(toolbar).getByRole("button", { name: "Show media bins" }),
  );
  expect(screen.queryByLabelText("Project files")).toBeNull();
  expect(
    screen.queryByRole("separator", { name: "Resize media sidebar" }),
  ).toBeNull();
  expect(within(toolbar).getByText("12 clips")).toBeTruthy();
  await user.click(within(toolbar).getByRole("button", { name: "List view" }));
  expect(
    within(column).getByRole("button", { name: "Select Ring road" }),
  ).toBeTruthy();
  await user.click(
    within(toolbar).getByRole("button", { name: "Show media bins" }),
  );
  expect(
    screen.getByRole("separator", { name: "Resize media sidebar" }),
  ).toBeTruthy();
});

test("the media library filters by source and highlights the current project folder", async () => {
  const user = userEvent.setup();
  render(
    <VideoMediaPool
      id="media"
      selectedId="road"
      onSelect={vi.fn()}
      onPreviewSource={vi.fn()}
      onResizeSidebar={vi.fn()}
    />,
  );
  const library = within(screen.getByRole("list", { name: "Library" }));
  const files = within(screen.getByRole("list", { name: "Project files" }));
  expect(
    library.getByRole("button", { name: "All footage", current: true }),
  ).toBeTruthy();
  for (const [drive, clip] of [
    ["Cloud drive", "Clifftop lighthouse"],
    ["Field drive", "Falls in the mist"],
    ["Travel drive", "Country church"],
  ]) {
    await user.click(library.getByRole("button", { name: drive }));
    const cards = within(screen.getByRole("region", { name: drive }));
    expect(cards.getAllByRole("button")).toHaveLength(4);
    expect(cards.getByRole("button", { name: `Select ${clip}` })).toBeTruthy();
  }
  const folder = files.getByRole("button", { name: "On the road" });
  expect(folder.getAttribute("data-dn-emphasis")).toBe("secondary");
  await user.click(folder);
  expect(
    files.getByRole("button", { name: "On the road", current: true }),
  ).toBeTruthy();
  const controls = within(
    screen.getByRole("toolbar", { name: "Footage controls" }),
  );
  expect(controls.getByText("3 clips").getAttribute("data-dn-emphasis")).toBe(
    "tertiary",
  );
  expect(controls.queryByText("On the road")).toBeNull();
  expect(screen.getByRole("region", { name: "On the road" })).toBeTruthy();
  expect(
    screen
      .getByRole("button", { name: "Select Ring road" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});
