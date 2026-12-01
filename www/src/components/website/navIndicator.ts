/**
 * Moves one shared background pill behind the hovered or focused nav link.
 * It rests on the current section's link and hides when there is none.
 */
export function initializeNavIndicator(nav: HTMLElement) {
  const indicator = nav.querySelector<HTMLElement>("[data-site-nav-indicator]");
  const links = [...nav.querySelectorAll<HTMLAnchorElement>("a")];
  if (!indicator || !links.length) return;

  const current = () => links.find((link) => link.hasAttribute("aria-current"));
  let target: HTMLAnchorElement | undefined;

  const place = (link: HTMLAnchorElement | undefined) => {
    target = link;
    if (!link) {
      indicator.removeAttribute("data-visible");
      return;
    }
    indicator.style.setProperty(
      "--site-nav-indicator-x",
      `${link.offsetLeft}px`,
    );
    indicator.style.setProperty(
      "--site-nav-indicator-y",
      `${link.offsetTop}px`,
    );
    indicator.style.setProperty(
      "--site-nav-indicator-width",
      `${link.offsetWidth}px`,
    );
    indicator.style.setProperty(
      "--site-nav-indicator-height",
      `${link.offsetHeight}px`,
    );
    indicator.setAttribute("data-visible", "");
  };

  for (const link of links) {
    link.addEventListener("pointerenter", () => place(link));
    link.addEventListener("focus", () => place(link));
  }
  nav.addEventListener("pointerleave", () => place(current()));
  nav.addEventListener("focusout", (event) => {
    if (!nav.contains(event.relatedTarget as Node | null)) place(current());
  });

  // Fonts and wrapping change link geometry; keep the pill on its link.
  new ResizeObserver(() => place(target)).observe(nav);

  place(current());
  requestAnimationFrame(() => indicator.setAttribute("data-ready", ""));
}
