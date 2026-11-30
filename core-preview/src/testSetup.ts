import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

// Base UI forwards pointer events when a chrome checkbox label is activated.
Object.defineProperty(window, "PointerEvent", {
  configurable: true,
  value: MouseEvent,
});

// jsdom has no scrolling layout; fragment restoration is observed through a spy.
Element.prototype.scrollIntoView = () => {};
