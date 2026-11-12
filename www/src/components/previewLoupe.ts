const LENS_ZOOM = 4;
const initialized = new WeakSet<HTMLElement>();

export function initializePreviewLoupe(shell: HTMLElement) {
  const toggle = shell.querySelector<HTMLButtonElement>(
    "[data-preview-inspect]",
  );
  const preview = shell.querySelector<HTMLElement>(
    ":scope > [data-preview-loupe-source]",
  );
  const lens = shell.querySelector<HTMLElement>(
    ":scope > [data-preview-loupe]",
  );
  const frame = lens?.querySelector<HTMLIFrameElement>(
    "[data-preview-loupe-content]",
  );
  const frameUrl = frame?.dataset.src;
  if (!preview || !lens || !frame || !frameUrl || initialized.has(shell)) {
    return;
  }
  initialized.add(shell);

  const example =
    preview.querySelector<HTMLElement>(":scope > [data-example-scaler]") ??
    preview;
  let enabled = !toggle || toggle.getAttribute("aria-pressed") === "true";
  let pointer: { x: number; y: number } | undefined;
  let plane: HTMLElement | null = null;
  let render: HTMLElement | null = null;

  const hide = () => {
    pointer = undefined;
    lens.removeAttribute("data-preview-loupe-visible");
  };

  const update = () => {
    if (!pointer) return;
    const bounds = preview.getBoundingClientRect();
    const { x, y } = pointer;
    if (
      x < bounds.left ||
      y < bounds.top ||
      x >= bounds.right ||
      y >= bounds.bottom
    ) {
      hide();
      return;
    }

    if (!frame.hasAttribute("src")) {
      frame.src = frameUrl;
      return;
    }
    if (!plane || !render) return;

    const exampleBounds = example.getBoundingClientRect();
    const width = example.offsetWidth || exampleBounds.width;
    const height = example.offsetHeight || exampleBounds.height;
    if (!width || !height || !exampleBounds.width) {
      hide();
      return;
    }

    // Preserve the original layout width and account for the preview's fit scale.
    const zoom = (LENS_ZOOM * exampleBounds.width) / width;
    render.style.width = `${width}px`;
    render.style.height = `${height}px`;
    render.style.zoom = String(zoom);

    const left = lens.offsetWidth / 2 - (x - exampleBounds.left) * LENS_ZOOM;
    const top = lens.offsetHeight / 2 - (y - exampleBounds.top) * LENS_ZOOM;
    plane.style.transform = `translate(${left}px, ${top}px)`;
    lens.style.left = `${x}px`;
    lens.style.top = `${y}px`;
    if (!lens.hasAttribute("data-preview-loupe-visible")) {
      // The inspection document has its own canvas and cannot inherit the site's background.
      render.ownerDocument.documentElement.style.backgroundColor =
        getComputedStyle(lens).backgroundColor;
    }
    lens.setAttribute("data-preview-loupe-visible", "");
  };

  const move = (event: PointerEvent) => {
    if (!enabled || event.pointerType === "touch") return;
    pointer = { x: event.clientX, y: event.clientY };
    update();
  };

  frame.addEventListener("load", () => {
    const document = frame.contentDocument;
    plane = document?.querySelector("[data-preview-inspection-plane]") ?? null;
    render =
      document?.querySelector("[data-preview-inspection-render]") ?? null;
    update();
  });

  if (toggle) {
    toggle.addEventListener("click", () => {
      enabled = !enabled;
      toggle.setAttribute("aria-pressed", String(enabled));
      if (!enabled) hide();
    });
  }

  // An inert preview delegates pointer events to its containing shell.
  const pointerSurface = preview.hasAttribute("inert") ? shell : preview;
  pointerSurface.addEventListener("pointerenter", move);
  pointerSurface.addEventListener("pointermove", move);
  pointerSurface.addEventListener("pointerleave", hide);
  pointerSurface.addEventListener("pointercancel", hide);
}
