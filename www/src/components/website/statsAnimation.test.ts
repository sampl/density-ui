import { expect, test } from "vitest";
import {
  formatStatValue,
  parseStatValue,
  statStartValue,
} from "./statsAnimation";

test("only whole-number stats animate", () => {
  expect(parseStatValue("85")).toBe(85);
  expect(parseStatValue("1,407")).toBe(1407);
  expect(parseStatValue("11px")).toBeUndefined();
  expect(parseStatValue("⌘K")).toBeUndefined();
});

test("counting starts at about half and keeps the source formatting", () => {
  expect(statStartValue(85)).toBe(43);
  expect(formatStatValue(statStartValue(1407), "1,407")).toBe("704");
  expect(formatStatValue(1407, "1,407")).toBe("1,407");
  expect(formatStatValue(85, "85")).toBe("85");
});
