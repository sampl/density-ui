import { densityThemes } from "density-ui/theme";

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
  const defaultFrameUrl = frame?.dataset.src;
  if (
    !preview ||
    !lens ||
    !frame ||
    !defaultFrameUrl ||
    initialized.has(shell)
  ) {
    return;
  }
  initialized.add(shell);

  const example =
    preview.querySelector<HTMLElement>(":scope > [data-example-scaler]") ??
    preview;
  const followsPreview = preview.hasAttribute(
    "data-preview-loupe-follow-preview",
  );
  const followedExample = followsPreview
    ? example.querySelector<HTMLElement>("[data-preview-loupe-url]")
    : null;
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

    const frameUrl =
      followedExample?.dataset.previewLoupeUrl || defaultFrameUrl;
    if (frame.getAttribute("src") !== frameUrl) {
      plane = null;
      render = null;
      if (followsPreview) lens.setAttribute("data-preview-loupe-loading", "");
      lens.removeAttribute("data-preview-loupe-visible");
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

    if (followsPreview) {
      const theme = densityThemes.find(
        ({ id }) => id === preview.dataset.dnTheme,
      );
      const mode = preview.dataset.dnColorMode;
      if (
        theme &&
        (mode === "light" || mode === "dark") &&
        theme.colorModes.includes(mode)
      ) {
        if (render.dataset.dnTheme !== theme.id) {
          render.dataset.dnTheme = theme.id;
        }
        if (render.dataset.dnColorMode !== mode) {
          render.dataset.dnColorMode = mode;
        }
      }
      lens.removeAttribute("data-preview-loupe-loading");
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
    if (followsPreview && document?.URL !== frame.src) return;
    plane = document?.querySelector("[data-preview-inspection-plane]") ?? null;
    render =
      document?.querySelector("[data-preview-inspection-render]") ?? null;
    update();
  });

  if (followsPreview) {
    const observer = new MutationObserver(update);
    observer.observe(preview, {
      attributeFilter: ["data-dn-theme", "data-dn-color-mode"],
    });
    if (followedExample) {
      observer.observe(followedExample, {
        attributeFilter: ["data-preview-loupe-url"],
      });
    }
  }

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
