import { readFileSync } from "node:fs";
import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  KeyboardShortcut,
  type KeyboardShortcutProps,
} from "./KeyboardShortcut";

describe("KeyboardShortcut", () => {
  it.each([
    ["light", "#f3f4f6", "rgb(243, 244, 246)"],
    ["dark", "#343a41", "rgb(52, 58, 65)"],
  ])("uses the %s theme's neutral item fill", (_, fill, expected) => {
    const style = document.createElement("style");
    // Resolve the theme fill because JSDOM cannot evaluate CSS variables.
    style.textContent = readFileSync(
      "src/react/components/KeyboardShortcut/KeyboardShortcut.css",
      "utf8",
    ).replaceAll("var(--dn-color-item)", fill);
    document.head.append(style);

    try {
      render(<KeyboardShortcut keys={["K"]} />);
      expect(
        getComputedStyle(screen.getByRole("img", { name: "K" }))
          .backgroundColor,
      ).toBe(expected);
    } finally {
      style.remove();
    }
  });

  it("requires keys without children or combined presentation props", () => {
    expectTypeOf<{}>().not.toExtend<KeyboardShortcutProps>();
    expectTypeOf<KeyboardShortcutProps>()
      .toHaveProperty("keys")
      .toEqualTypeOf<readonly string[]>();
    expectTypeOf<KeyboardShortcutProps>().not.toHaveProperty("children");
    expectTypeOf<KeyboardShortcutProps>().not.toHaveProperty("combined");
    expectTypeOf<KeyboardShortcutProps>().not.toHaveProperty("display");
  });

  it.each([
    {
      platform: "mac",
      keys: ["mod", "K"],
      display: "⌘K",
      parts: ["⌘", "K"],
      label: "Command + K",
    },
    {
      platform: "mac",
      keys: ["mod", "shift", "P"],
      display: "⌘⇧P",
      parts: ["⌘", "⇧", "P"],
      label: "Command + Shift + P",
    },
    {
      platform: "windows",
      keys: ["mod", "K"],
      display: "Ctrl+K",
      parts: ["Ctrl", "+", "K"],
      label: "Ctrl + K",
    },
    {
      platform: "windows",
      keys: ["mod", "shift", "P"],
      display: "Ctrl+Shift+P",
      parts: ["Ctrl", "+", "Shift", "+", "P"],
      label: "Ctrl + Shift + P",
    },
  ] as const)(
    "renders one shortcut box: $display",
    ({ platform, keys, display, parts, label }) => {
      const { container } = render(
        <KeyboardShortcut keys={keys} platform={platform} />,
      );
      const shortcut = screen.getByRole("img", { name: label });
      expect(container.querySelectorAll("kbd")).toHaveLength(1);
      expect(container.firstElementChild).toBe(shortcut);
      expect(shortcut.tagName).toBe("KBD");
      expect(shortcut.textContent).toBe(display);
      expect(Array.from(shortcut.children, (item) => item.textContent)).toEqual(
        parts,
      );
    },
  );

  it("renders nothing for an empty shortcut", () => {
    const { container } = render(<KeyboardShortcut keys={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("keeps a literal shortcut together in one box on either platform", () => {
    const { container, rerender } = render(
      <KeyboardShortcut keys={["⌘K"]} platform="mac" />,
    );
    expect(container.querySelectorAll("kbd")).toHaveLength(1);
    expect(container.querySelector("kbd")?.textContent).toBe("⌘K");
    expect(container.querySelector("kbd")?.children).toHaveLength(1);
    rerender(<KeyboardShortcut keys={["⌘K"]} platform="windows" />);
    expect(container.querySelectorAll("kbd")).toHaveLength(1);
    expect(container.querySelector("kbd")?.textContent).toBe("⌘K");
    expect(container.querySelector("kbd")?.children).toHaveLength(1);
  });

  it("renders literal keys that match object prototype names", () => {
    const { container } = render(
      <KeyboardShortcut
        keys={["constructor", "toString", "__proto__"]}
        platform="windows"
      />,
    );
    expect(container.querySelectorAll("kbd")).toHaveLength(1);
    expect(container.querySelector("kbd")?.textContent).toBe(
      "constructor+toString+__proto__",
    );
    expect(
      screen.getByLabelText("constructor + toString + __proto__"),
    ).toBeTruthy();
  });

  it("keeps explicit modifiers distinct from the adapting primary modifier", () => {
    const { rerender } = render(
      <KeyboardShortcut
        keys={["mod", "ctrl", "alt", "meta"]}
        platform="windows"
      />,
    );
    expect(
      screen.getByLabelText("Ctrl + Ctrl + Alt + Windows").textContent,
    ).toBe("Ctrl+Ctrl+Alt+Win");
    rerender(
      <KeyboardShortcut keys={["mod", "ctrl", "alt", "meta"]} platform="mac" />,
    );
    expect(
      screen.getByLabelText("Command + Control + Option + Command").textContent,
    ).toBe("⌘⌃⌥⌘");
  });

  it("supports literal, navigation, and single keys without registering shortcuts", () => {
    const { container } = render(
      <KeyboardShortcut
        keys={["enter", "escape", "arrowLeft", "F12"]}
        platform="windows"
      />,
    );
    expect(container.querySelectorAll("kbd")).toHaveLength(1);
    expect(
      screen.getByLabelText("Enter + Escape + Left arrow + F12"),
    ).toBeTruthy();
    expect(container.querySelector("button")).toBeNull();
  });

  it("detects Mac clients while respecting an explicit override", () => {
    vi.spyOn(window.navigator, "platform", "get").mockReturnValue("MacIntel");
    const { rerender } = render(<KeyboardShortcut keys={["mod", "S"]} />);
    expect(screen.getByLabelText("Command + S")).toBeTruthy();
    rerender(<KeyboardShortcut keys={["mod", "S"]} platform="windows" />);
    expect(screen.getByLabelText("Ctrl + S")).toBeTruthy();
    vi.restoreAllMocks();
  });

  it("hydrates deterministic server labels before detecting the client", async () => {
    vi.spyOn(window.navigator, "platform", "get").mockReturnValue("MacIntel");
    const element = <KeyboardShortcut keys={["mod", "K"]} />;
    const container = document.createElement("div");
    container.innerHTML = renderToString(element);
    expect(container.textContent).toBe("Ctrl+K");
    const onRecoverableError = vi.fn();
    let root: ReturnType<typeof hydrateRoot>;
    await act(async () => {
      root = hydrateRoot(container, element, { onRecoverableError });
    });
    expect(container.textContent).toBe("⌘K");
    expect(onRecoverableError).not.toHaveBeenCalled();
    await act(async () => root.unmount());
    vi.restoreAllMocks();
  });

  it("inherits Density attributes and permits an accessible label override", () => {
    const { container, rerender } = render(<KeyboardShortcut keys={["K"]} />);
    expect(container.firstElementChild?.hasAttribute("data-dn-size")).toBe(
      false,
    );
    expect(container.firstElementChild?.hasAttribute("data-dn-emphasis")).toBe(
      false,
    );
    rerender(
      <KeyboardShortcut
        keys={["K"]}
        size="sm"
        emphasis="secondary"
        aria-label="Search shortcut"
      />,
    );
    const group = screen.getByLabelText("Search shortcut");
    expect(group.getAttribute("data-dn-size")).toBe("sm");
    expect(group.getAttribute("data-dn-emphasis")).toBe("secondary");
  });
});
