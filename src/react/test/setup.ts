import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

if (typeof window !== "undefined") {
  afterEach(() => {
    cleanup();
  });

  class TestResizeObserver {
    private readonly callback: ResizeObserverCallback;

    constructor(callback: ResizeObserverCallback) {
      this.callback = callback;
    }

    observe() {
      // jsdom never lays out elements, so chart frames that wait for a real
      // measurement would otherwise be stuck on their loading state forever.
      // Fire once with a stand-in width (matches ChartFrame's CHART_WIDTH
      // fallback) so tests see rendered chart content by default.
      this.callback(
        [{ contentRect: { width: 480 } } as ResizeObserverEntry],
        this as unknown as ResizeObserver,
      );
    }

    unobserve() {}
    disconnect() {}
  }

  Object.defineProperty(window, "ResizeObserver", {
    configurable: true,
    value: TestResizeObserver,
  });

  Object.defineProperty(globalThis, "ResizeObserver", {
    configurable: true,
    value: TestResizeObserver,
  });

  Object.defineProperty(window, "PointerEvent", {
    configurable: true,
    value: MouseEvent,
  });

  Object.defineProperty(globalThis, "PointerEvent", {
    configurable: true,
    value: MouseEvent,
  });

  if (!globalThis.CSS) {
    Object.defineProperty(globalThis, "CSS", {
      configurable: true,
      value: {},
    });
  }

  if (!globalThis.CSS.escape) {
    // React Aria uses CSS.escape to locate focused collection items. jsdom does
    // not provide it, while supported browsers do.
    Object.defineProperty(globalThis.CSS, "escape", {
      configurable: true,
      value: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, "\\\\$&"),
    });
  }

  Object.defineProperty(window, "requestAnimationFrame", {
    configurable: true,
    value: (callback: FrameRequestCallback) => window.setTimeout(callback, 0),
  });

  Object.defineProperty(window, "cancelAnimationFrame", {
    configurable: true,
    value: (handle: number) => window.clearTimeout(handle),
  });

  if (!Element.prototype.getAnimations) {
    // jsdom has no running Web Animations; scroll areas query these after focus changes.
    Element.prototype.getAnimations = () => [];
  }

  if (!HTMLElement.prototype.hasPointerCapture) {
    HTMLElement.prototype.hasPointerCapture = vi.fn(() => false);
  }

  if (!HTMLElement.prototype.setPointerCapture) {
    HTMLElement.prototype.setPointerCapture = vi.fn();
  }

  if (!HTMLElement.prototype.releasePointerCapture) {
    HTMLElement.prototype.releasePointerCapture = vi.fn();
  }
}
