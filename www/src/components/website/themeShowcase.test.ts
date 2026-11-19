// @vitest-environment jsdom
import { densityThemes } from "density-ui/theme";
import { afterEach, expect, test, vi } from "vitest";
import { initializeThemeShowcase } from "./themeShowcase";

const ROTATION_INTERVAL = 6_000;

function mockMotion(matches = false) {
  vi.useFakeTimers({
    toFake: [
      "setTimeout",
      "clearTimeout",
      "performance",
      "requestAnimationFrame",
      "cancelAnimationFrame",
    ],
  });
  const preference = Object.assign(new EventTarget(), { matches });
  vi.stubGlobal("matchMedia", () => preference);
  return preference;
}

function fixture() {
  const root = document.createElement("section");
  root.innerHTML = `
    ${densityThemes.map(({ id }) => `<button data-showcase-theme="${id}"><svg><circle data-showcase-countdown-progress></circle></svg></button>`).join("")}
    <div data-dn-theme-preview data-dn-color-mode="dark">
      <button>First control</button><button>Second control</button>
    </div>`;
  document.body.append(root);
  initializeThemeShowcase(root);
  const preview = root.querySelector<HTMLElement>("[data-dn-theme-preview]")!;
  return {
    buttons: Array.from(
      root.querySelectorAll<HTMLButtonElement>("[data-showcase-theme]"),
    ),
    preview,
    controls: Array.from(preview.querySelectorAll("button")),
  };
}

function countdownButton(buttons: HTMLButtonElement[]) {
  return buttons.find((button) => button.hasAttribute("data-counting-down"));
}

function countdownProgress(button: HTMLButtonElement) {
  return Number(
    button
      .querySelector("[data-showcase-countdown-progress]")!
      .getAttribute("stroke-dashoffset"),
  );
}

function pointer(target: HTMLElement, type: string, pointerType = "mouse") {
  target.dispatchEvent(
    Object.assign(new Event(type), { pointerType, buttons: 0 }),
  );
}

afterEach(() => {
  document.body.replaceChildren();
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals(); // cspell:ignore unstub
});

test("advances through the registry every six seconds and wraps", () => {
  mockMotion();
  const { buttons, preview } = fixture();

  for (const [index, { id }] of densityThemes.entries()) {
    expect(preview.dataset.dnTheme).toBe(id);
    expect(buttons[index].hasAttribute("data-current")).toBe(true);
    expect(buttons[index].getAttribute("aria-pressed")).toBe("false");
    vi.advanceTimersByTime(ROTATION_INTERVAL - 1);
    expect(preview.dataset.dnTheme).toBe(id);
    vi.advanceTimersByTime(1);
  }

  expect(preview.dataset.dnTheme).toBe(densityThemes[0].id);
});

test("the countdown runs against the same six-second interval as the theme", () => {
  mockMotion();
  const { buttons, preview } = fixture();

  expect(countdownButton(buttons)).toBe(buttons[0]);
  expect(countdownProgress(buttons[0])).toBe(0);
  vi.advanceTimersByTime(ROTATION_INTERVAL / 2);
  expect(countdownProgress(buttons[0])).toBeCloseTo(0.5, 1);
  vi.advanceTimersByTime(ROTATION_INTERVAL / 2 - 1);
  expect(countdownProgress(buttons[0])).toBeCloseTo(1, 1);
  expect(preview.dataset.dnTheme).toBe(densityThemes[0].id);

  vi.advanceTimersByTime(1);
  expect(preview.dataset.dnTheme).toBe(densityThemes[1].id);
  expect(buttons[0].hasAttribute("data-counting-down")).toBe(false);
  expect(countdownButton(buttons)).toBe(buttons[1]);
  expect(countdownProgress(buttons[1])).toBe(0);
});

test("locks, switches, and unlocks a theme without affecting other previews", () => {
  mockMotion();
  const first = fixture();
  const second = fixture();
  const redmond = first.buttons.at(-1)!;

  first.buttons[0].click();
  vi.advanceTimersByTime(ROTATION_INTERVAL);
  expect(first.preview.dataset.dnTheme).toBe(densityThemes[0].id);
  expect(second.preview.dataset.dnTheme).toBe(densityThemes[1].id);
  expect(second.preview.dataset.dnColorMode).toBe("dark");

  redmond.click();
  expect(first.preview.dataset.dnTheme).toBe(densityThemes.at(-1)!.id);
  expect(first.preview.dataset.dnColorMode).toBe("light");
  expect(first.buttons[0].getAttribute("aria-pressed")).toBe("false");
  expect(redmond.getAttribute("aria-pressed")).toBe("true");
  expect(redmond.hasAttribute("data-current")).toBe(false);
  expect(countdownButton(first.buttons)).toBeUndefined();

  redmond.click();
  expect(redmond.getAttribute("aria-pressed")).toBe("false");
  expect(redmond.hasAttribute("data-current")).toBe(true);
  expect(countdownButton(first.buttons)).toBe(redmond);
  expect(countdownProgress(redmond)).toBe(0);
  vi.advanceTimersByTime(ROTATION_INTERVAL);
  expect(first.preview.dataset.dnTheme).toBe(densityThemes[0].id);
  expect(first.preview.dataset.dnColorMode).toBe("light");
});

test("waits until both preview hover and focus clear before a fresh interval", () => {
  mockMotion();
  const { buttons, preview, controls } = fixture();

  vi.advanceTimersByTime(4_500);
  preview.dispatchEvent(new Event("pointerenter"));
  controls[0].focus();
  preview.dispatchEvent(new Event("pointerleave"));
  controls[1].focus();
  vi.advanceTimersByTime(ROTATION_INTERVAL * 2);
  expect(preview.dataset.dnTheme).toBe(densityThemes[0].id);
  expect(countdownButton(buttons)).toBeUndefined();

  preview.dispatchEvent(new Event("pointerenter"));
  controls[1].blur();
  vi.advanceTimersByTime(ROTATION_INTERVAL * 2);
  expect(preview.dataset.dnTheme).toBe(densityThemes[0].id);

  preview.dispatchEvent(new Event("pointerleave"));
  expect(countdownButton(buttons)).toBe(buttons[0]);
  expect(countdownProgress(buttons[0])).toBe(0);
  vi.advanceTimersByTime(ROTATION_INTERVAL - 1);
  expect(preview.dataset.dnTheme).toBe(densityThemes[0].id);
  vi.advanceTimersByTime(1);
  expect(preview.dataset.dnTheme).toBe(densityThemes[1].id);
});

test("supports manual selection while reduced motion disables rotation", () => {
  const motion = mockMotion(true);
  const { buttons, preview } = fixture();

  vi.advanceTimersByTime(ROTATION_INTERVAL * 2);
  expect(preview.dataset.dnTheme).toBe(densityThemes[0].id);
  expect(countdownButton(buttons)).toBeUndefined();
  buttons[2].click();
  vi.advanceTimersByTime(ROTATION_INTERVAL * 2);
  expect(preview.dataset.dnTheme).toBe(densityThemes[2].id);
  buttons[2].click();
  vi.advanceTimersByTime(ROTATION_INTERVAL * 2);
  expect(preview.dataset.dnTheme).toBe(densityThemes[2].id);

  motion.matches = false;
  motion.dispatchEvent(new Event("change"));
  expect(countdownButton(buttons)).toBe(buttons[2]);
  vi.advanceTimersByTime(ROTATION_INTERVAL);
  expect(preview.dataset.dnTheme).toBe(densityThemes[3].id);
});

test("temporarily previews a theme and restores autoplay with its original appearance", () => {
  mockMotion();
  const { buttons, preview } = fixture();
  const redmond = buttons.at(-1)!;
  vi.advanceTimersByTime(ROTATION_INTERVAL);

  pointer(redmond, "pointerenter");
  expect(preview.dataset.dnTheme).toBe(densityThemes.at(-1)!.id);
  expect(preview.dataset.dnColorMode).toBe("light");
  expect(redmond.hasAttribute("data-previewing")).toBe(true);
  expect(redmond.getAttribute("aria-pressed")).toBe("false");
  expect(countdownButton(buttons)).toBeUndefined();
  vi.advanceTimersByTime(ROTATION_INTERVAL * 2);
  expect(preview.dataset.dnTheme).toBe(densityThemes.at(-1)!.id);

  pointer(redmond, "pointerleave");
  expect(preview.dataset.dnTheme).toBe(densityThemes[1].id);
  expect(preview.dataset.dnColorMode).toBe("dark");
  expect(redmond.hasAttribute("data-previewing")).toBe(false);
  vi.advanceTimersByTime(ROTATION_INTERVAL);
  expect(preview.dataset.dnTheme).toBe(densityThemes[2].id);
});

test("restores the locked theme under reduced motion and lets clicks commit a preview", () => {
  mockMotion(true);
  const { buttons, preview } = fixture();
  const redmond = buttons.at(-1)!;
  buttons[2].click();

  pointer(redmond, "pointerenter", "touch");
  expect(preview.dataset.dnTheme).toBe(densityThemes[2].id);
  pointer(redmond, "pointerenter", "pen");
  expect(preview.dataset.dnTheme).toBe(densityThemes.at(-1)!.id);
  expect(buttons[2].getAttribute("aria-pressed")).toBe("true");
  pointer(redmond, "pointercancel", "pen");
  expect(preview.dataset.dnTheme).toBe(densityThemes[2].id);
  expect(preview.dataset.dnColorMode).toBe("dark");

  pointer(redmond, "pointerenter");
  redmond.click();
  pointer(redmond, "pointerleave");
  expect(preview.dataset.dnTheme).toBe(densityThemes.at(-1)!.id);
  expect(redmond.getAttribute("aria-pressed")).toBe("true");
  expect(preview.dataset.dnColorMode).toBe("light");
});
