// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { useExamplePaneSizes } from "./useExamplePaneSizes";

const storageKey = "density-ui:example-pane-sizes:v1:test-example";
const otherStorageKey = "density-ui:example-pane-sizes:v1:other-example";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(storageKey);
  localStorage.removeItem(otherStorageKey);
});

test("restores sizes across mounts and keeps examples independent", () => {
  const example = renderHook(() => useExamplePaneSizes("test-example"));
  expect(example.result.current[0]).toEqual({});
  expect(localStorage.getItem(storageKey)).toBeNull();

  act(() => {
    example.result.current[1]("sidebar", 240);
    example.result.current[1]("terminal", 160);
  });
  example.unmount();

  const other = renderHook(() => useExamplePaneSizes("other-example"));
  expect(other.result.current[0]).toEqual({});
  act(() => other.result.current[1]("sidebar", 320));
  other.unmount();

  const reopened = renderHook(() => useExamplePaneSizes("test-example"));
  expect(reopened.result.current[0]).toEqual({ sidebar: 240, terminal: 160 });
});

test("preserves sizes saved by another copy of the same example", () => {
  const first = renderHook(() => useExamplePaneSizes("test-example"));
  const second = renderHook(() => useExamplePaneSizes("test-example"));
  act(() => first.result.current[1]("sidebar", 240));
  act(() => second.result.current[1]("terminal", 160));

  const reopened = renderHook(() => useExamplePaneSizes("test-example"));
  expect(reopened.result.current[0]).toEqual({ sidebar: 240, terminal: 160 });
});

test("ignores invalid saved values and malformed storage", () => {
  localStorage.setItem(
    storageKey,
    '{"sidebar":240,"terminal":"160","negative":-4,"overflow":1e999}',
  );
  localStorage.setItem(otherStorageKey, "{");

  const example = renderHook(() => useExamplePaneSizes("test-example"));
  expect(example.result.current[0]).toEqual({ sidebar: 240 });
  act(() => example.result.current[1]("sidebar", Number.NaN));
  expect(example.result.current[0]).toEqual({ sidebar: 240 });

  const other = renderHook(() => useExamplePaneSizes("other-example"));
  expect(other.result.current[0]).toEqual({});
});

test("keeps resizing when browser storage is unavailable", () => {
  const unavailable = () => {
    throw new Error("Storage unavailable");
  };
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(unavailable);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(unavailable);

  const { result } = renderHook(() => useExamplePaneSizes("test-example"));
  act(() => result.current[1]("sidebar", 240));
  act(() => result.current[1]("terminal", 160));
  expect(result.current[0]).toEqual({ sidebar: 240, terminal: 160 });
});
