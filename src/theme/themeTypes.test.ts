import { expect, it } from "vitest";
import type {
  DensityOptionalThemeVariableName,
  DensityRequiredThemeVariableName,
  DensityThemeVariableName,
  DensityThemeValues,
} from "./index";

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

it("requires the contained item background in the public theme contract", () => {
  const item: DensityRequiredThemeVariableName = "--dn-color-item";
  expect(item).toBe("--dn-color-item");
});

it("exposes palette hue inputs and excludes derived palette values", () => {
  const blue: DensityThemeVariableName = "--dn-color-blue";
  const purple: DensityThemeVariableName = "--dn-color-purple";
  // @ts-expect-error Shared styles derive this palette color.
  const foreground: DensityThemeVariableName = "--dn-color-red-foreground";
  // @ts-expect-error Shared styles derive this categorical slot.
  const slot: DensityThemeVariableName = "--dn-color-chart-series-1";
  expect([blue, purple]).not.toContain(foreground);
  expect([blue, purple]).not.toContain(slot);
});

it("allows optional color overrides in a complete theme value map", () => {
  const required = {} as Record<DensityRequiredThemeVariableName, string>;
  const override: DensityOptionalThemeVariableName = "--dn-color-destructive";
  const inherited: DensityThemeValues = required;
  const explicit: DensityThemeValues = { ...required, [override]: "red" };
  expect(inherited[override]).toBeUndefined();
  expect(explicit[override]).toBe("red");
});

it("allows placeholder text to override the tertiary fallback", () => {
  const placeholder: DensityOptionalThemeVariableName =
    "--dn-color-text-placeholder";
  const required = {} as Record<DensityRequiredThemeVariableName, string>;
  const values: DensityThemeValues = { ...required, [placeholder]: "green" };
  expect(values[placeholder]).toBe("green");
});

it("keeps surface finishes optional for existing complete palettes", () => {
  const image: DensityOptionalThemeVariableName =
    "--dn-background-image-depth--1";
  const edge: DensityOptionalThemeVariableName =
    "--dn-shadow-clickable-active-edge";
  const required = {} as Record<DensityRequiredThemeVariableName, string>;
  const values: DensityThemeValues = {
    ...required,
    [image]: "none",
    [edge]: "0 0 0 0 transparent",
  };
  expect(values[image]).toBe("none");
  expect(values[edge]).toContain("transparent");
});

it("allows typable foreground and filled clickable border defaults", () => {
  const foreground: DensityOptionalThemeVariableName =
    "--dn-color-typable-outline-disabled-foreground";
  const border: DensityOptionalThemeVariableName =
    "--dn-color-clickable-primary-selected-active-border";
  const required = {} as Record<DensityRequiredThemeVariableName, string>;
  const values: DensityThemeValues = required;
  expect(values[foreground]).toBeUndefined();
  expect(values[border]).toBeUndefined();
});
