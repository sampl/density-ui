// @vitest-environment jsdom
// cspell:ignore haspopup menuitemcheckbox
import { afterEach, expect, test, vi } from "vitest";
import { initializeDropdownMenu } from "./dropdownMenu";

function fixture() {
  document.body.innerHTML = `
    <div data-dropdown>
      <button data-dropdown-trigger aria-haspopup="menu" aria-expanded="false">More preview actions</button>
      <div role="menu" hidden>
        <button type="button" role="menuitemcheckbox" aria-checked="false" tabindex="-1">Debug mode</button>
        <button type="button" role="menuitemcheckbox" aria-checked="false" tabindex="-1">Zoom</button>
        <a role="menuitem" tabindex="-1" href="#example">Open example in a new tab</a>
      </div>
    </div>
    <button data-outside>Copy code</button>
  `;
  const root = document.querySelector<HTMLElement>("[data-dropdown]")!;
  const trigger = root.querySelector<HTMLButtonElement>(
    "[data-dropdown-trigger]",
  )!;
  const menu = root.querySelector<HTMLElement>('[role="menu"]')!;
  const [debug, zoom] = menu.querySelectorAll<HTMLButtonElement>("button");
  const link = menu.querySelector<HTMLAnchorElement>("a")!;
  const outside = document.querySelector<HTMLButtonElement>("[data-outside]")!;
  initializeDropdownMenu(root);
  return { trigger, menu, debug, zoom, link, outside };
}

function press(element: HTMLElement, key: string) {
  element.dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
  );
}

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

test("opens from the keyboard, moves focus, and returns it on Escape", () => {
  const { trigger, menu, debug, zoom, link } = fixture();
  press(trigger, "ArrowDown");
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(menu.hidden).toBe(false);
  expect(document.activeElement).toBe(debug);

  press(debug, "ArrowUp");
  expect(document.activeElement).toBe(link);
  press(link, "Home");
  expect(document.activeElement).toBe(debug);
  press(debug, "z");
  expect(document.activeElement).toBe(zoom);
  press(zoom, "Escape");

  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(menu.hidden).toBe(true);
  expect(document.activeElement).toBe(trigger);
});

test("runs the menu item's action before returning focus to the trigger", () => {
  const { trigger, menu, debug } = fixture();
  debug.addEventListener("click", () =>
    debug.setAttribute("aria-checked", "true"),
  );
  trigger.click();
  debug.click();
  expect(debug.getAttribute("aria-checked")).toBe("true");
  expect(menu.hidden).toBe(true);
  expect(document.activeElement).toBe(trigger);
});

test("leaves focus outside when the user clicks outside", () => {
  const { trigger, menu, outside } = fixture();
  trigger.click();
  outside.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  outside.focus();
  expect(menu.hidden).toBe(true);
  expect(document.activeElement).toBe(outside);
});

test("closes on Tab and lets the browser continue from the trigger", () => {
  const { trigger, menu, debug } = fixture();
  trigger.click();
  press(debug, "Tab");
  expect(menu.hidden).toBe(true);
  expect(document.activeElement).toBe(trigger);
});

test("keeps an open menu inside the viewport when its trigger is near either edge", () => {
  const { trigger, menu, debug } = fixture();
  vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(320);
  const bounds = vi.spyOn(menu, "getBoundingClientRect");
  bounds.mockReturnValue(new DOMRect(-136, 0, 216, 106));
  trigger.click();
  expect(menu.style.getPropertyValue("--dropdown-offset-x")).toBe("144px");

  bounds.mockReturnValue(new DOMRect(120, 0, 216, 106));
  window.dispatchEvent(new Event("resize"));
  expect(menu.style.getPropertyValue("--dropdown-offset-x")).toBe("-24px");
  press(debug, "Escape");
});
