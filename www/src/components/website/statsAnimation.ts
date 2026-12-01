const DURATION_MS = 1200;
const START_FRACTION = 0.5;
const WHOLE_NUMBER = /^\d{1,3}(,\d{3})*$|^\d+$/;

/** Parses "1,407" or "85"; other values (such as "11px" or "⌘K") don't animate. */
export function parseStatValue(value: string): number | undefined {
  const trimmed = value.trim();
  return WHOLE_NUMBER.test(trimmed) ? Number(trimmed.replaceAll(",", "")) : undefined;
}

/** Formats like the source value: with thousands separators only if it had them. */
export function formatStatValue(count: number, template: string): string {
  return template.includes(",") ? count.toLocaleString("en-US") : String(count);
}

export function statStartValue(target: number): number {
  return Math.round(target * START_FRACTION);
}

const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3;

/**
 * Counts each whole-number stat up from about half its value the first time the
 * stats scroll into view. Without motion, or without IntersectionObserver, the
 * final values stay as rendered.
 */
export function animateStats(stats: HTMLElement) {
  if (
    typeof IntersectionObserver === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const counters = [...stats.querySelectorAll<HTMLElement>("[data-stat-value]")].flatMap(
    (element) => {
      const template = element.dataset.statValue ?? "";
      const target = parseStatValue(template);
      return target === undefined ? [] : [{ element, template, target }];
    },
  );
  if (!counters.length) return;

  for (const { element, template, target } of counters) {
    element.textContent = formatStatValue(statStartValue(target), template);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / DURATION_MS);
        const eased = easeOutCubic(progress);
        for (const { element, template, target } of counters) {
          const start = statStartValue(target);
          element.textContent = formatStatValue(
            Math.round(start + (target - start) * eased),
            template,
          );
        }
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
    { threshold: 0.4 },
  );
  observer.observe(stats);
}
