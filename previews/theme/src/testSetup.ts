import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

Object.defineProperty(window, "PointerEvent", {
  configurable: true,
  value: MouseEvent,
});

// React Aria looks up focused collection items with CSS.escape, which jsdom lacks.
if (!globalThis.CSS?.escape) {
  Object.defineProperty(globalThis, "CSS", {
    configurable: true,
    value: {
      ...globalThis.CSS,
      escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, "\\$&"),
    },
  });
}

// jsdom lacks the animation inspection that ScrollArea uses for its viewport.
Object.defineProperty(Element.prototype, "getAnimations", {
  configurable: true,
  value: () => [],
});

class ResizeObserverMock {
  constructor(private callback: ResizeObserverCallback) {}
  observe(target: Element) {
    this.callback(
      [{ target, contentRect: { width: 480 } } as ResizeObserverEntry],
      this as unknown as ResizeObserver,
    );
  }
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, "ResizeObserver", {
  configurable: true,
  value: ResizeObserverMock,
});
