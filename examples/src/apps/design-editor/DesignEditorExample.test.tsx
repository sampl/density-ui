// @vitest-environment jsdom
// cspell:ignore unstub
import "../../../../src/react/test/setup";
import { act, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import DesignEditorExample from "./DesignEditorExample";

afterEach(() => vi.unstubAllGlobals());

test("design rulers surround the scene with quiet labels and preserve canvas overlays", () => {
  render(<DesignEditorExample />);
  for (const label of ["Horizontal design ruler", "Vertical design ruler"]) {
    const ruler = screen.getByRole("group", { name: label });
    expect(ruler.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(ruler.closest(".dn-base-ui-canvas-scene")).toBeNull();
  }
  expect(
    screen
      .getByLabelText("Website design canvas")
      .getAttribute("data-dn-depth"),
  ).toBe("-1");
  expect(
    screen.getByRole("img", { name: "Illustrated mountain landscape" }),
  ).toBeTruthy();
  expect(
    screen
      .getByRole("button", { name: "Selection tool" })
      .closest(".dn-base-ui-canvas-overlays"),
  ).toBeTruthy();
});

test("ruler origins follow the frame on resize independently of preview scaling", () => {
  const resizeCallbacks: (() => void)[] = [];
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        resizeCallbacks.push(callback);
      }
      observe() {}
      disconnect() {}
    },
  );
  render(<DesignEditorExample />);
  const canvas = screen.getByLabelText("Website design canvas");
  const frame = screen.getByRole("img", {
    name: "Illustrated mountain landscape",
  }).parentElement!;
  Object.defineProperties(canvas, {
    clientWidth: { configurable: true, value: 1000 },
    clientHeight: { configurable: true, value: 600 },
  });
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue(
    new DOMRect(100, 60, 500, 300),
  );
  const frameBounds = vi
    .spyOn(frame, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(150, 110, 360, 256));
  act(() => resizeCallbacks.forEach((resize) => resize()));
  const horizontal = screen.getByRole("group", {
    name: "Horizontal design ruler",
  });
  const vertical = screen.getByRole("group", { name: "Vertical design ruler" });
  expect(horizontal.style.width).toBe("1000px");
  expect(vertical.style.height).toBe("600px");
  expect(horizontal.querySelector('[data-value="0"]')?.getAttribute("x1")).toBe(
    "100",
  );
  expect(vertical.querySelector('[data-value="0"]')?.getAttribute("y1")).toBe(
    "100",
  );
  // A 1440-unit frame occupies 720 local CSS pixels despite the preview's half scale.
  expect(
    horizontal.querySelector('[data-value="200"]')?.getAttribute("x1"),
  ).toBe("200");
  Object.defineProperty(canvas, "clientWidth", {
    configurable: true,
    value: 1200,
  });
  vi.mocked(canvas.getBoundingClientRect).mockReturnValue(
    new DOMRect(100, 60, 600, 300),
  );
  frameBounds.mockReturnValue(new DOMRect(250, 160, 360, 256));
  act(() => resizeCallbacks.forEach((resize) => resize()));
  expect(horizontal.style.width).toBe("1200px");
  expect(horizontal.querySelector('[data-value="0"]')?.getAttribute("x1")).toBe(
    "300",
  );
  expect(vertical.querySelector('[data-value="0"]')?.getAttribute("y1")).toBe(
    "200",
  );
});

test("file identity uses the Core title pair and a separate filled Draft badge", () => {
  render(<DesignEditorExample />);
  const title = screen.getByText("Website illustrations");
  const pair = title.closest("[data-dn-title-pair]")!;
  expect(pair).toBeTruthy();
  expect(title.parentElement).toBe(pair);
  expect(title.hasAttribute("data-dn-title-pair-title")).toBe(true);
  const subtitle = pair.querySelector(
    ":scope > [data-dn-title-pair-subtitle]",
  )!;
  expect(within(subtitle as HTMLElement).getByText("Design team")).toBeTruthy();
  expect(subtitle.textContent).not.toContain("·");
  const draft = within(subtitle as HTMLElement).getByText("Draft");
  expect(draft.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(draft.getAttribute("data-dn-appearance")).toBe("filled");
});

test("Design and Prototype use underline tabs with Design selected", () => {
  render(<DesignEditorExample />);
  const tabs = screen.getByRole("tablist", { name: "Inspector mode" });
  expect(tabs.getAttribute("data-dn-tabs-style")).toBe("underline");
  expect(
    within(tabs).getByRole("tab", { name: "Design", selected: true }),
  ).toBeTruthy();
  expect(
    within(tabs).getByRole("tab", { name: "Prototype", selected: false }),
  ).toBeTruthy();
});

test("left panels keep quiet headings and page selection without Assets or indicator dots", () => {
  render(<DesignEditorExample />);
  const sidebar = within(
    screen.getByRole("complementary", { name: "Layers sidebar" }),
  );
  expect(sidebar.queryByRole("group", { name: "Assets" })).toBeNull();
  expect(sidebar.queryByText("Assets")).toBeNull();
  for (const name of ["Pages", "Layers"]) {
    const panel = sidebar.getByRole("group", { name });
    expect(within(panel).getByText(name).getAttribute("data-dn-emphasis")).toBe(
      "tertiary",
    );
  }
  const pages = sidebar.getByRole("group", { name: "Pages" });
  expect(pages.querySelector(".dn-base-ui-indicator")).toBeNull();
  expect(
    within(pages)
      .getByRole("button", { name: "Website" })
      .getAttribute("aria-current"),
  ).toBe("page");
  expect(
    within(pages).getByRole("button", { name: "Search pages" }),
  ).toBeTruthy();
  expect(within(pages).getByRole("button", { name: "Add page" })).toBeTruthy();
});

test("the properties toolbar keeps Share and Publish without an account avatar", () => {
  render(<DesignEditorExample />);
  const sidebar = screen.getByRole("complementary", {
    name: "Properties sidebar",
  });
  expect(sidebar.querySelector(".dn-base-ui-avatar")).toBeNull();
  const share = within(sidebar).getByRole("button", { name: "Share" });
  expect(share.nextElementSibling).toBe(
    within(sidebar).getByRole("button", { name: "Publish" }),
  );
  expect(
    within(sidebar).getByText("Fill").hasAttribute("data-dn-emphasis"),
  ).toBe(false);
});
