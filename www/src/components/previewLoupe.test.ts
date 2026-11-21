// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { initializePreviewLoupe } from "./previewLoupe";

function fixture({
  inert = false,
  inspect = true,
  configured = true,
  enabled = true,
  followPreview = false,
} = {}) {
  const shell = document.createElement("div");
  shell.innerHTML = `
    ${inspect ? `<button data-preview-inspect aria-pressed="${enabled}"></button>` : ""}
    <div data-preview-loupe-source ${followPreview ? 'data-preview-loupe-follow-preview data-dn-theme="density-acid" data-dn-color-mode="dark"' : ""}>
      <div data-example-scaler><button>Live example</button><div ${followPreview ? 'data-preview-loupe-url="/examples/stock-trading-tool/inspect/"' : ""}></div></div>
    </div>
    <div data-preview-loupe aria-hidden="true" inert>
      <iframe data-preview-loupe-content ${configured ? 'data-src="/inspect/"' : ""}></iframe>
    </div>
  `;
  document.body.append(shell);
  const toggle = shell.querySelector<HTMLButtonElement>(
    "[data-preview-inspect]",
  )!;
  const preview = shell.querySelector<HTMLElement>(
    "[data-preview-loupe-source]",
  )!;
  const scaler = preview.querySelector<HTMLElement>("[data-example-scaler]")!;
  const lens = shell.querySelector<HTMLElement>("[data-preview-loupe]")!;
  const frame = lens.querySelector("iframe")!;
  const plane = document.createElement("div");
  plane.setAttribute("data-preview-inspection-plane", "");
  const render = document.createElement("main");
  render.setAttribute("data-preview-inspection-render", "");
  const frameDocument = document.implementation.createHTMLDocument();
  plane.append(render);
  frameDocument.body.append(plane);
  vi.spyOn(frame, "contentDocument", "get").mockReturnValue(frameDocument);
  vi.spyOn(preview, "getBoundingClientRect").mockReturnValue(
    new DOMRect(20, 30, 400, 200),
  );
  vi.spyOn(scaler, "getBoundingClientRect").mockReturnValue(
    new DOMRect(20, 30, 400, 200),
  );
  vi.spyOn(scaler, "offsetWidth", "get").mockReturnValue(1200);
  vi.spyOn(scaler, "offsetHeight", "get").mockReturnValue(600);
  vi.spyOn(lens, "offsetWidth", "get").mockReturnValue(288);
  vi.spyOn(lens, "offsetHeight", "get").mockReturnValue(288);
  preview.toggleAttribute("inert", inert);
  initializePreviewLoupe(shell);
  return { shell, toggle, preview, lens, frame, plane, render };
}

function point(
  element: HTMLElement,
  type: string,
  clientX = 120,
  clientY = 100,
  pointerType = "mouse",
) {
  const event = new MouseEvent(type, { clientX, clientY });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  element.dispatchEvent(event);
}

function visible(lens: HTMLElement) {
  return lens.hasAttribute("data-preview-loupe-visible");
}

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

test("the gallery loupe follows the example and mirrors supported appearance changes", async () => {
  const { preview, lens, frame, render } = fixture({
    inspect: false,
    followPreview: true,
  });
  const source = preview.querySelector<HTMLElement>(
    "[data-preview-loupe-url]",
  )!;
  const inspection = render.ownerDocument;
  const stockUrl = source.dataset.previewLoupeUrl;
  const chatUrl = "/examples/ai-chat-app/inspect/";

  const finishInspectionLoad = (url: string) => {
    Object.defineProperty(inspection, "URL", {
      configurable: true,
      value: new URL(url, document.baseURI).href,
    });
    frame.dispatchEvent(new Event("load"));
  };

  point(preview, "pointerenter");
  expect(frame.getAttribute("src")).toBe(stockUrl);
  finishInspectionLoad(stockUrl!);
  expect(visible(lens)).toBe(true);
  expect(render.dataset.dnTheme).toBe("density-acid");
  expect(render.dataset.dnColorMode).toBe("dark");

  preview.dataset.dnColorMode = "light";
  await Promise.resolve();
  expect(render.dataset.dnColorMode).toBe("light");
  expect(frame.getAttribute("src")).toBe(stockUrl);

  preview.dataset.dnTheme = "density-redmond-95";
  preview.dataset.dnColorMode = "light";
  await Promise.resolve();
  expect(render.dataset.dnTheme).toBe("density-redmond-95");
  expect(render.dataset.dnColorMode).toBe("light");
  expect(frame.getAttribute("src")).toBe(stockUrl);

  preview.dataset.dnTheme = "unknown";
  preview.dataset.dnColorMode = "unknown";
  await Promise.resolve();
  expect(render.dataset.dnTheme).toBe("density-redmond-95");
  expect(render.dataset.dnColorMode).toBe("light");

  source.dataset.previewLoupeUrl = chatUrl;
  preview.dataset.dnTheme = "density-modern";
  preview.dataset.dnColorMode = "dark";
  await Promise.resolve();
  expect(visible(lens)).toBe(false);
  expect(lens.hasAttribute("data-preview-loupe-loading")).toBe(true);
  expect(frame.getAttribute("src")).toBe(chatUrl);
  finishInspectionLoad(stockUrl!);
  expect(visible(lens)).toBe(false);

  finishInspectionLoad(chatUrl);
  point(preview, "pointermove", 160, 140);
  expect(lens.hasAttribute("data-preview-loupe-loading")).toBe(false);
  expect(visible(lens)).toBe(true);
  expect(render.dataset.dnTheme).toBe("density-modern");
  expect(render.dataset.dnColorMode).toBe("dark");
  expect(frame.getAttribute("src")).toBe(chatUrl);
});

test("starts on and loads the separate render on the first pointer hover", () => {
  const { toggle, preview, lens, frame, plane, render } = fixture();
  const other = fixture();

  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(visible(lens)).toBe(false);
  expect(frame.hasAttribute("src")).toBe(false);

  point(preview, "pointerenter", 120, 100, "touch");
  point(preview, "pointermove", 120, 20);
  expect(visible(lens)).toBe(false);
  expect(frame.hasAttribute("src")).toBe(false);

  point(preview, "pointerenter");
  expect(visible(lens)).toBe(false);
  expect(frame.getAttribute("src")).toBe("/inspect/");
  frame.dispatchEvent(new Event("load"));

  expect(visible(lens)).toBe(true);
  expect(lens.style.left).toBe("120px");
  expect(lens.style.top).toBe("100px");
  expect(plane.style.transform).toBe("translate(-256px, -136px)");
  expect(render.style.width).toBe("1200px");
  expect(render.style.height).toBe("600px");
  expect(Number(render.style.zoom)).toBeCloseTo(4 / 3);

  point(preview, "pointermove", 160, 140);
  expect(lens.style.left).toBe("160px");
  expect(lens.style.top).toBe("140px");
  expect(plane.style.transform).toBe("translate(-416px, -296px)");
  expect(visible(other.lens)).toBe(false);
  expect(other.frame.hasAttribute("src")).toBe(false);
});

test("hides on exit and restores the lens when the pointer returns", () => {
  const { toggle, preview, lens, frame } = fixture();
  point(preview, "pointerenter");
  frame.dispatchEvent(new Event("load"));
  expect(visible(lens)).toBe(true);
  point(preview, "pointerleave");

  expect(visible(lens)).toBe(false);
  expect(toggle.getAttribute("aria-pressed")).toBe("true");

  point(preview, "pointerenter");
  expect(visible(lens)).toBe(true);
});

test("starts off and leaves the interactive example intact when disabled", () => {
  const { toggle, preview, lens, frame } = fixture({ enabled: false });
  preview.style.filter = "contrast(1)";
  point(preview, "pointerenter");
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(frame.hasAttribute("src")).toBe(false);

  toggle.click();
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(frame.hasAttribute("src")).toBe(false);
  point(preview, "pointerenter");
  frame.dispatchEvent(new Event("load"));
  expect(visible(lens)).toBe(true);

  toggle.click();

  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(visible(lens)).toBe(false);
  expect(preview.style.filter).toBe("contrast(1)");
});

test("uses the shell for inert previews and hides on movement beyond the preview", () => {
  const { shell, lens, frame } = fixture({ inert: true });
  point(shell, "pointermove");
  frame.dispatchEvent(new Event("load"));
  expect(visible(lens)).toBe(true);

  point(shell, "pointermove", 120, 20);
  expect(visible(lens)).toBe(false);
});

test("shows a configured loupe without an Inspect toggle", () => {
  const { preview, lens, frame } = fixture({ inspect: false });
  point(preview, "pointerenter");
  expect(frame.getAttribute("src")).toBe("/inspect/");

  frame.dispatchEvent(new Event("load"));
  expect(visible(lens)).toBe(true);

  point(preview, "pointerleave");
  expect(visible(lens)).toBe(false);
});

test("matches the inspection background to the lens when it appears", () => {
  const { preview, lens, frame, render } = fixture();
  const inspectionPage = render.ownerDocument.documentElement;
  lens.style.backgroundColor = "rgb(34, 34, 34)";

  point(preview, "pointerenter");
  frame.dispatchEvent(new Event("load"));
  expect(inspectionPage.style.backgroundColor).toBe("rgb(34, 34, 34)");

  point(preview, "pointerleave");
  lens.style.backgroundColor = "rgb(250, 250, 250)";
  point(preview, "pointerenter");
  expect(inspectionPage.style.backgroundColor).toBe("rgb(250, 250, 250)");
});

test("ignores previews without an inspection URL", () => {
  const { preview, lens, frame } = fixture({ configured: false });
  point(preview, "pointerenter");

  expect(frame.hasAttribute("src")).toBe(false);
  expect(visible(lens)).toBe(false);
});
