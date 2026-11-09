import { expect, it } from "vitest";
import type { DensityThemeVariableName, DensityThemeValues } from "./index";

it("exposes exact CSS token names and a complete CSS value map", () => {
  const token: DensityThemeVariableName = "--dn-color-text";
  // Misspelled Density variables must fail even when their prefix is correct.
  // @ts-expect-error The catalog does not contain this token.
  const misspelled: DensityThemeVariableName = "--dn-color-text-missing";
  // A complete theme value map cannot silently omit the other tokens.
  // @ts-expect-error This map is incomplete.
  const incomplete: DensityThemeValues = { "--dn-color-text": "#000" };
  expect(token).toBe("--dn-color-text");
  expect(misspelled).not.toBe(token);
  expect(incomplete[token]).toBe("#000");
});

it("includes signed depth colors in the public theme contract", () => {
  const depth: DensityThemeVariableName = "--dn-color-depth--2";
  // @ts-expect-error The signed scale ends at depth 2.
  const removed: DensityThemeVariableName = "--dn-color-depth-7";
  expect(depth).not.toBe(removed);
});
