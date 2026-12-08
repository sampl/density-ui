// cspell:ignore menuitemcheckbox menuitemradio
const menuItemSelector =
  '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

const initialized = new WeakSet<HTMLElement>();

export function initializeDropdownMenu(root: HTMLElement) {
  const triggerButton = root.querySelector<HTMLButtonElement>(
    "[data-dropdown-trigger]",
  );
  const menuPanel = root.querySelector<HTMLElement>('[role="menu"]');
  if (!triggerButton || !menuPanel || initialized.has(root)) return;
  const trigger = triggerButton;
  const menu = menuPanel;
  initialized.add(root);

  const document = root.ownerDocument;
  const view = document.defaultView;
  const items = () =>
    [...menu.querySelectorAll<HTMLElement>(menuItemSelector)].filter(
      (item) => !item.hidden,
    );

  let search = "";
  let lastSearchTime = 0;

  function dismiss(restoreFocus = false) {
    if (menu.hidden) return;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus();
    menu.hidden = true;
    document.removeEventListener("pointerdown", dismissOutside);
    view?.removeEventListener("resize", fitHorizontally);
    search = "";
  }

  function dismissOutside(event: PointerEvent) {
    if (!event.composedPath().includes(root)) dismiss();
  }

  function fitHorizontally() {
    menu.style.removeProperty("--dropdown-offset-x");
    const { left, right } = menu.getBoundingClientRect();
    const gutter = 8;
    const availableWidth = document.documentElement.clientWidth;
    const minimumShift = gutter - left;
    const maximumShift = availableWidth - gutter - right;
    const shift = Math.max(minimumShift, Math.min(0, maximumShift));
    menu.style.setProperty("--dropdown-offset-x", `${shift}px`);
  }

  function show(edge: "first" | "last") {
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    fitHorizontally();
    view?.addEventListener("resize", fitHorizontally);
    const options = items();
    const item = edge === "first" ? options[0] : options.at(-1);
    item?.focus();
    document.addEventListener("pointerdown", dismissOutside);
  }

  trigger.addEventListener("click", () => {
    if (menu.hidden) show("first");
    else dismiss(true);
  });

  trigger.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    show(event.key === "ArrowDown" ? "first" : "last");
  });

  root.addEventListener("focusout", (event) => {
    if (
      event.relatedTarget instanceof Node &&
      root.contains(event.relatedTarget)
    ) {
      return;
    }
    dismiss();
  });

  menu.addEventListener("click", (event) => {
    const item = (event.target as Element).closest(menuItemSelector);
    if (!item || !menu.contains(item)) return;
    if (item.getAttribute("aria-disabled") === "true") {
      event.preventDefault();
      return;
    }
    dismiss(true);
  });

  menu.addEventListener("keydown", (event) => {
    switch (event.key) {
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        dismiss(true);
        return;
      case "Tab":
        dismiss(true);
        return;
    }

    const options = items();
    const current = options.indexOf(document.activeElement as HTMLElement);
    let next: HTMLElement | undefined;
    switch (event.key) {
      case "ArrowDown":
        next = options[(current + 1) % options.length];
        break;
      case "ArrowUp":
        next = options[(current - 1 + options.length) % options.length];
        break;
      case "Home":
        next = options[0];
        break;
      case "End":
        next = options.at(-1);
        break;
      case " ":
        if (document.activeElement instanceof HTMLAnchorElement) {
          event.preventDefault();
          document.activeElement.click();
        }
        return;
      default: {
        if (
          event.key.length !== 1 ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey
        ) {
          return;
        }
        const character = event.key.toLocaleLowerCase();
        search =
          event.timeStamp - lastSearchTime > 500
            ? character
            : search + character;
        lastSearchTime = event.timeStamp;
        const repeating = [...search].every((letter) => letter === character);
        const prefix = repeating ? character : search;
        const start = repeating ? current + 1 : current;
        const ordered = [...options.slice(start), ...options.slice(0, start)];
        next = ordered.find((item) =>
          (item.getAttribute("aria-label") ?? item.textContent ?? "")
            .trim()
            .toLocaleLowerCase()
            .startsWith(prefix),
        );
      }
    }
    event.preventDefault();
    next?.focus();
  });
}
