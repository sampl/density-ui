import { StrictMode } from "react";
import userEvent from "@testing-library/user-event";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CorePreview } from "./CorePreview";
import { catalogSections } from "./catalog/catalog";

// cspell:ignore unstub

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("restores a section fragment after mounting native specimens", () => {
  const previous = window.location.href;
  const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
  window.history.replaceState(null, "", "#layout");
  try {
    const { container } = render(<CorePreview />);
    expect(scroll).toHaveBeenCalledWith({ block: "start" });
    expect(scroll.mock.instances[0]).toBe(container.querySelector("#layout"));
  } finally {
    window.history.replaceState(null, "", previous);
  }
});

it("derives a nested sidebar outline from the mounted h1 and h2 headings", () => {
  const { container } = render(<CorePreview />);
  const navigation = screen.getByRole("navigation", { name: "Core sections" });
  const headings = container.querySelectorAll(".core-catalog-section > h2");
  expect(within(navigation).getAllByRole("link")).toHaveLength(
    catalogSections.length + headings.length,
  );
  for (const heading of headings) {
    const link = navigation.querySelector<HTMLAnchorElement>(
      `a[href="#${heading.id}"]`,
    )!;
    expect(link.textContent).toBe(
      heading.querySelector(".core-catalog-heading-title")?.textContent ??
        heading.textContent,
    );
    const parentSection = heading.closest("section")!;
    const parentLink = link
      .closest("ul")
      ?.parentElement?.querySelector(":scope > a");
    expect(parentLink?.getAttribute("href")).toBe(`#${parentSection.id}`);
  }
  expect(
    navigation.querySelector('a[href="#clickable-filled-heading"]')
      ?.textContent,
  ).toBe("Appearance filled");
  expect(
    navigation.querySelector('a[href="#layout-wrap-heading"]')?.textContent,
  ).toBe("Wrap");
  const typableLinks = navigation
    .querySelector('a[href="#typable"]')!
    .parentElement!.querySelectorAll(":scope > ul a");
  expect([...typableLinks].map((link) => link.textContent)).toEqual([
    "Appearance",
    "States",
  ]);
});

it("lists every Layout subgroup and restores direct subgroup navigation", () => {
  const previous = window.location.href;
  const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
  window.history.replaceState(null, "", "#layout-gap-heading");
  try {
    const { container } = render(<CorePreview />);
    const navigation = screen.getByRole("navigation", {
      name: "Core sections",
    });
    const layout = within(container.querySelector("#layout")! as HTMLElement);
    for (const [title, id] of [
      ["Layout and orientation", "layout-orientation-heading"],
      ["Wrap", "layout-wrap-heading"],
      ["Justify", "layout-justify-heading"],
      ["Align", "layout-align-heading"],
      ["Gap", "layout-gap-heading"],
      ["Padding", "layout-padding-heading"],
      ["Flex", "layout-flex-heading"],
    ]) {
      const heading = layout.getByRole("heading", {
        level: 2,
        name: title === "Wrap" ? "Wrap data-dn-wrap" : title,
      });
      expect(heading.id).toBe(id);
      expect(heading.hasAttribute("data-dn-size")).toBe(false);
      expect(
        within(navigation)
          .getByRole("link", { name: title })
          .getAttribute("href"),
      ).toBe(`#${id}`);
    }
    expect(scroll.mock.instances[0]).toBe(
      container.querySelector("#layout-gap-heading"),
    );
    expect(
      navigation
        .querySelector('[aria-current="location"]')
        ?.getAttribute("href"),
    ).toBe("#layout-gap-heading");
  } finally {
    window.history.replaceState(null, "", previous);
  }
});

it("lists every Surface subgroup and restores direct subgroup navigation", () => {
  const previous = window.location.href;
  const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
  window.history.replaceState(null, "", "#surfaces-radius-heading");
  try {
    const { container } = render(<CorePreview />);
    const navigation = within(
      screen.getByRole("navigation", { name: "Core sections" }),
    );
    const surfaces = within(
      container.querySelector("#surfaces")! as HTMLElement,
    );
    for (const [title, attribute, id] of [
      ["Depth", "depth", "surfaces-depth-heading"],
      ["Border", "border", "surfaces-border-heading"],
      ["Radius", "radius", "surfaces-radius-heading"],
      ["Shadow", "shadow", "surfaces-shadow-heading"],
      ["Nested depth", "depth", "surfaces-nested-depth-heading"],
    ]) {
      const heading = surfaces.getByRole("heading", {
        level: 2,
        name: `${title} data-dn-${attribute}`,
      });
      expect(heading.id).toBe(id);
      expect(heading.hasAttribute("data-dn-orientation")).toBe(false);
      expect(
        navigation.getByRole("link", { name: title }).getAttribute("href"),
      ).toBe(`#${id}`);
    }
    expect(scroll.mock.instances[0]).toBe(
      container.querySelector("#surfaces-radius-heading"),
    );
    expect(
      navigation
        .getByRole("link", { name: "Radius" })
        .getAttribute("aria-current"),
    ).toBe("location");
  } finally {
    window.history.replaceState(null, "", previous);
  }
});

it("lists every Typography subgroup and restores direct subgroup navigation", () => {
  const previous = window.location.href;
  const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
  window.history.replaceState(null, "", "#typography-size-heading");
  try {
    const { container } = render(<CorePreview />);
    const navigation = within(
      screen.getByRole("navigation", { name: "Core sections" }),
    );
    const typography = within(
      container.querySelector("#typography")! as HTMLElement,
    );
    expect(navigation.queryByRole("link", { name: "Title only" })).toBeNull();
    for (const [title, detail, id] of [
      ["Font family", "data-dn-font-family", "typography-font-family-heading"],
      ["Size", "data-dn-size", "typography-size-heading"],
      ["Emphasis", "data-dn-emphasis", "typography-emphasis-heading"],
      [
        "Title and subtitle",
        "data-dn-title-pair · data-dn-orientation",
        "typography-title-pair-heading",
      ],
    ]) {
      const heading = typography.getByRole("heading", {
        level: 2,
        name: `${title} ${detail}`,
      });
      expect(heading.id).toBe(id);
      expect(heading.hasAttribute("data-dn-orientation")).toBe(false);
      expect(
        navigation
          .getAllByRole("link", { name: title })
          .some((link) => link.getAttribute("href") === `#${id}`),
      ).toBe(true);
    }
    expect(scroll.mock.instances[0]).toBe(
      container.querySelector("#typography-size-heading"),
    );
    expect(
      navigation
        .getByRole("link", { name: "Size", current: "location" })
        .getAttribute("aria-current"),
    ).toBe("location");
  } finally {
    window.history.replaceState(null, "", previous);
  }
});

it("lists every Inheritance case and restores direct case navigation", () => {
  const previous = window.location.href;
  const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
  window.history.replaceState(null, "", "#inheritance-color-heading");
  try {
    const { container } = render(<CorePreview />);
    const navigation = within(
      screen.getByRole("navigation", { name: "Core sections" }),
    );
    const inheritance = within(
      container.querySelector("#inheritance")! as HTMLElement,
    );
    for (const [title, detail, id] of [
      ["Size", "data-dn-size", "inheritance-size-heading"],
      ["Emphasis", "data-dn-emphasis", "inheritance-emphasis-heading"],
      ["Color", "data-dn-color", "inheritance-color-heading"],
      [
        "Appearance (local only)",
        "data-dn-appearance",
        "inheritance-appearance-heading",
      ],
      [
        "Theme and depth",
        "data-dn-theme · data-dn-depth",
        "inheritance-theme-heading",
      ],
    ]) {
      const heading = inheritance.getByRole("heading", {
        level: 2,
        name: `${title} ${detail}`,
      });
      expect(heading.id).toBe(id);
      expect(heading.hasAttribute("data-dn-orientation")).toBe(false);
      expect(
        navigation
          .getAllByRole("link", { name: title })
          .some((link) => link.getAttribute("href") === `#${id}`),
      ).toBe(true);
    }
    expect(scroll.mock.instances[0]).toBe(
      container.querySelector("#inheritance-color-heading"),
    );
    expect(
      navigation
        .getByRole("link", { name: "Color", current: "location" })
        .getAttribute("href"),
    ).toBe("#inheritance-color-heading");
  } finally {
    window.history.replaceState(null, "", previous);
  }
});

it("restores and highlights a direct matrix fragment and follows hash changes", () => {
  const previous = window.location.href;
  const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
  window.history.replaceState(null, "", "#typable-appearance-heading");
  try {
    const { container } = render(<CorePreview />);
    const navigation = screen.getByRole("navigation", {
      name: "Core sections",
    });
    expect(scroll.mock.instances[0]).toBe(
      container.querySelector("#typable-appearance-heading"),
    );
    expect(
      navigation
        .querySelector('[aria-current="location"]')
        ?.getAttribute("href"),
    ).toBe("#typable-appearance-heading");
    window.history.replaceState(null, "", "#layout");
    fireEvent(window, new HashChangeEvent("hashchange"));
    expect(
      navigation.querySelectorAll('[aria-current="location"]'),
    ).toHaveLength(1);
    expect(
      navigation
        .querySelector('[aria-current="location"]')
        ?.getAttribute("href"),
    ).toBe("#layout");
  } finally {
    window.history.replaceState(null, "", previous);
  }
});

it("mounts one native catalog in StrictMode and links every visible section", () => {
  const { container, unmount } = render(
    <StrictMode>
      <CorePreview />
    </StrictMode>,
  );
  expect(container.querySelectorAll(".core-catalog-section")).toHaveLength(
    catalogSections.length,
  );
  for (const { id, title } of catalogSections) {
    expect(
      screen
        .getAllByRole("link", { name: title })
        .some((link) => link.getAttribute("href") === `#${id}`),
    ).toBe(true);
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  }
  const host = container.querySelector(".core-catalog")!;
  unmount();
  expect(host.children).toHaveLength(0);
});

it("scopes debug to specimens without resetting edited native fields", () => {
  const { container } = render(<CorePreview />);
  const host = container.querySelector(".core-catalog")!;
  const input = host.querySelector<HTMLInputElement>("input")!;
  fireEvent.input(input, { target: { value: "Edited specimen" } });
  fireEvent.click(screen.getByRole("checkbox", { name: "Debug" }));
  expect(host.hasAttribute("data-dn-debug-mode")).toBe(true);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);
  expect(host.querySelector("input")).toBe(input);
  expect(input.value).toBe("Edited specimen");
  fireEvent.click(screen.getByRole("checkbox", { name: "Debug" }));
  expect(host.hasAttribute("data-dn-debug-mode")).toBe(false);
});

it("starts with a narrower sidebar and resizes through keyboard controls without replacing specimens", () => {
  const { container } = render(<CorePreview />);
  const rail = screen.getByRole("separator", { name: "Resize Core sidebar" });
  const panel = document.getElementById(rail.getAttribute("aria-controls")!)!;
  const input = container.querySelector<HTMLInputElement>(
    ".core-catalog input",
  )!;
  input.value = "Retained while resizing";
  expect(panel.style.width).toBe("224px");
  expect(rail.getAttribute("aria-valuenow")).toBe("224");
  fireEvent.keyDown(rail, { key: "ArrowRight" });
  expect(panel.style.width).toBe("240px");
  fireEvent.keyDown(rail, { key: "ArrowLeft" });
  expect(panel.style.width).toBe("224px");
  fireEvent.keyDown(rail, { key: "Home" });
  fireEvent.keyDown(rail, { key: "ArrowLeft" });
  expect(panel.style.width).toBe("160px");
  fireEvent.keyDown(rail, { key: "End" });
  fireEvent.keyDown(rail, { key: "ArrowRight" });
  expect(panel.style.width).toBe("400px");
  expect(container.querySelector(".core-catalog input")).toBe(input);
  expect(input.value).toBe("Retained while resizing");
});

it("clamps pointer resizing to the workspace and stops after pointer release", () => {
  let available = 500;
  const original = HTMLElement.prototype.getBoundingClientRect;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      const rect = original.call(this);
      return this.classList.contains("core-preview-workspace")
        ? { ...rect, width: available }
        : rect;
    },
  );
  render(<CorePreview />);
  const rail = screen.getByRole("separator", { name: "Resize Core sidebar" });
  const panel = document.getElementById(rail.getAttribute("aria-controls")!)!;
  const capture = vi.fn();
  rail.setPointerCapture = capture;
  const pointer = (type: string, x: number, id = 1) => {
    const event = new MouseEvent(type, {
      bubbles: true,
      clientX: x,
      button: 0,
    });
    Object.defineProperty(event, "pointerId", { value: id });
    fireEvent(rail, event);
  };
  expect(rail.getAttribute("aria-valuemax")).toBe("300");
  pointer("pointerdown", 100);
  expect(capture).toHaveBeenCalledWith(1);
  expect(document.activeElement).toBe(rail);
  pointer("pointermove", 500, 2);
  expect(panel.style.width).toBe("224px");
  pointer("pointermove", 500);
  expect(panel.style.width).toBe("300px");
  pointer("pointerup", 500);
  pointer("pointermove", 0);
  expect(panel.style.width).toBe("300px");
  available = 250;
  fireEvent(window, new Event("resize"));
  expect(panel.style.width).toBe("150px");
  expect(rail.getAttribute("aria-valuemin")).toBe("150");
  expect(rail.getAttribute("aria-valuemax")).toBe("150");
});

it("follows OS changes in chrome while retaining the specimen palette", () => {
  let onChange: (() => void) | undefined;
  const media = {
    matches: false,
    addEventListener: vi.fn((_type: string, callback: () => void) => {
      onChange = callback;
    }),
    removeEventListener: vi.fn(),
  };
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => media),
  );
  const previous = document.body.getAttribute("data-dn-theme");
  const { container, unmount } = render(<CorePreview />);
  expect(document.body.getAttribute("data-dn-theme")).toBe(
    "density-modern-light",
  );
  media.matches = true;
  act(() => onChange?.());
  expect(document.body.getAttribute("data-dn-theme")).toBe(
    "density-modern-dark",
  );
  expect(
    container.querySelector(".core-catalog")?.getAttribute("data-dn-theme"),
  ).toBe("density-modern-light");
  unmount();
  expect(document.body.getAttribute("data-dn-theme")).toBe(previous);
  expect(media.removeEventListener).toHaveBeenCalled();
  expect(container.children).toHaveLength(0);
});

it.each([
  ["localhost", true],
  ["127.0.0.1", true],
  ["[::1]", true],
  ["densityui.com", false],
] as const)("filters draft theme options at %s", async (hostname, local) => {
  const user = userEvent.setup();
  render(<CorePreview hostname={hostname} />);
  const picker = screen.getByRole("combobox", { name: "Theme" });
  expect(picker.textContent).toBe("Density Modern light");
  await user.click(picker);
  await screen.findByRole("option", { name: "Density Modern light" });
  const dark = screen.getByRole("group", { name: "Dark" });
  const light = screen.getByRole("group", { name: "Light" });
  expect(
    dark.compareDocumentPosition(light) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(screen.getByRole("option", { name: "Onyx" })).toBeTruthy();
  for (const name of [
    "Nord light",
    "[DRAFT] Studio light",
    "[DRAFT] Studio",
    "[DRAFT] Sculpted",
  ])
    expect(screen.queryByRole("option", { name }) !== null).toBe(local);
});

it("retains an explicitly selected draft after its picker option is hidden", async () => {
  const user = userEvent.setup();
  const { container, rerender } = render(<CorePreview hostname="localhost" />);
  const picker = screen.getByRole("combobox", { name: "Theme" });
  await user.click(picker);
  await user.click(
    await screen.findByRole("option", { name: "[DRAFT] Sculpted" }),
  );
  expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
    "[DRAFT] Sculpted",
  );
  rerender(<CorePreview hostname="densityui.com" />);
  expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
    "[DRAFT] Sculpted",
  );
  expect(
    container.querySelector(".core-catalog")?.getAttribute("data-dn-theme"),
  ).toBe("density-sculpted-dark");
  await user.click(screen.getByRole("combobox", { name: "Theme" }));
  await screen.findByRole("option", { name: "Density Modern light" });
  expect(screen.queryByRole("option", { name: "[DRAFT] Sculpted" })).toBeNull();
  await user.click(
    screen.getByRole("option", { name: "Density Modern light" }),
  );
  expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
    "Density Modern light",
  );
  expect(
    container.querySelector(".core-catalog")?.getAttribute("data-dn-theme"),
  ).toBe("density-modern-light");
});
