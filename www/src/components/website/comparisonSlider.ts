export function initializeComparisonSlider(slider: HTMLElement) {
  const range = slider.querySelector<HTMLInputElement>('input[type="range"]');
  if (!range) return;

  const updatePosition = () => {
    slider.style.setProperty("--comparison-position", `${range.value}%`);
  };

  range.addEventListener("input", updatePosition);
  updatePosition();
}
