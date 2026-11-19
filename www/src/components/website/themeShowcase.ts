import { setPreviewTheme } from "../previewAppearance";

const ROTATION_INTERVAL = 6_000;

function showCountdown(button: HTMLButtonElement, deadline: number) {
  const ring = button.querySelector<SVGCircleElement>(
    "[data-showcase-countdown-progress]",
  );
  if (!ring) return;

  button.setAttribute("data-counting-down", "");
  ring.setAttribute("stroke-dashoffset", "0");

  // Draw from the rotation deadline so delayed frames don't slow the ring.
  const draw = () => {
    const remaining = Math.max(0, deadline - window.performance.now());
    ring.setAttribute(
      "stroke-dashoffset",
      String(1 - remaining / ROTATION_INTERVAL),
    );
    if (remaining > 0) frame = window.requestAnimationFrame(draw);
  };
  let frame = window.requestAnimationFrame(draw);

  return () => {
    window.cancelAnimationFrame(frame);
    button.removeAttribute("data-counting-down");
  };
}

export function initializeThemeShowcase(showcase: HTMLElement) {
  const preview = showcase.querySelector<HTMLElement>(
    "[data-dn-theme-preview]",
  );
  const themes = Array.from(
    showcase.querySelectorAll<HTMLButtonElement>("[data-showcase-theme]"),
  );
  if (!preview || themes.length === 0) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let displayedIndex = 0;
  let hoverIndex: number | undefined;
  let baseColorMode = preview.dataset.dnColorMode ?? "light";
  let locked = false;
  let pointerInside = false;
  let focusInside = preview.contains(document.activeElement);
  let timer: number | undefined;
  let hideCountdown: (() => void) | undefined;

  const renderTheme = (index: number) => {
    const theme = themes[index].dataset.showcaseTheme;
    if (!theme) return baseColorMode;
    preview.dataset.dnColorMode = baseColorMode;
    return setPreviewTheme(preview, theme).mode;
  };

  const render = (commit = false) => {
    if (commit) baseColorMode = renderTheme(displayedIndex);
    if (!commit || (hoverIndex !== undefined && hoverIndex !== displayedIndex))
      renderTheme(hoverIndex ?? displayedIndex);
    for (const [index, button] of themes.entries()) {
      const displayed = index === displayedIndex;
      button.setAttribute("aria-pressed", String(displayed && locked));
      button.toggleAttribute("data-current", displayed && !locked);
      button.toggleAttribute("data-previewing", index === hoverIndex);
    }
  };

  const schedule = () => {
    window.clearTimeout(timer);
    hideCountdown?.();
    hideCountdown = undefined;
    if (
      locked ||
      hoverIndex !== undefined ||
      pointerInside ||
      focusInside ||
      reducedMotion.matches
    )
      return;
    const deadline = window.performance.now() + ROTATION_INTERVAL;
    timer = window.setTimeout(() => {
      displayedIndex = (displayedIndex + 1) % themes.length;
      render(true);
      schedule();
    }, ROTATION_INTERVAL);
    hideCountdown = showCountdown(themes[displayedIndex], deadline);
  };

  for (const [index, button] of themes.entries()) {
    button.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch" || event.buttons !== 0) return;
      hoverIndex = index;
      render();
      schedule();
    });
    const endHover = (event: PointerEvent) => {
      if (event.pointerType === "touch" || hoverIndex !== index) return;
      hoverIndex = undefined;
      render();
      schedule();
    };
    button.addEventListener("pointerleave", endHover);
    button.addEventListener("pointercancel", endHover);
    button.addEventListener("click", () => {
      locked = !locked || displayedIndex !== index;
      displayedIndex = index;
      render(true);
      schedule();
    });
  }

  preview.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch") return;
    pointerInside = true;
    schedule();
  });
  const leavePreview = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointerInside = false;
    schedule();
  };
  preview.addEventListener("pointerleave", leavePreview);
  preview.addEventListener("pointercancel", leavePreview);
  preview.addEventListener("focusin", () => {
    focusInside = true;
    schedule();
  });
  preview.addEventListener("focusout", (event) => {
    if (
      event.relatedTarget instanceof Node &&
      preview.contains(event.relatedTarget)
    )
      return;
    focusInside = false;
    schedule();
  });
  reducedMotion.addEventListener("change", schedule);

  render(true);
  schedule();
}
