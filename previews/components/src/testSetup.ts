import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

Object.defineProperty(window, "PointerEvent", {
  configurable: true,
  value: MouseEvent,
});
