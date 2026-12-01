/** Converts a pointer's x position to a 0–100 percentage across the slider. */
export function pointerPercent(clientX: number, left: number, width: number) {
  if (width <= 0) return 50;
  return Math.min(100, Math.max(0, ((clientX - left) / width) * 100));
}

export function initializeComparisonSlider(slider: HTMLElement) {
  const range = slider.querySelector<HTMLInputElement>('input[type="range"]');
  if (!range) return;

  const updatePosition = () => {
    slider.style.setProperty(
      "--comparison-requested-position",
      `${range.value}%`,
    );
  };

  range.addEventListener("input", updatePosition);

  // A hovering mouse or pen moves the divider directly; touch keeps the native
  // drag so the page can still scroll. The range input stays the source of truth,
  // so keyboard users and assistive technology see the same value.
  slider.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const bounds = slider.getBoundingClientRect();
    range.value = String(
      pointerPercent(event.clientX, bounds.left, bounds.width),
    );
    updatePosition();
  });

  updatePosition();
}
