// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import MeterRadialSizeExample from "./MeterRadialSizeExample";

describe("MeterRadial size documentation", () => {
  it("keeps compact size captions outside the small rings", () => {
    const document = new DOMParser().parseFromString(
      renderToStaticMarkup(<MeterRadialSizeExample />),
      "text/html",
    );

    expect(document.querySelectorAll('[role="meter"]')).toHaveLength(11);
    for (const size of [
      "5xs",
      "4xs",
      "3xs",
      "2xs",
      "xs",
      "sm",
      "md",
      "lg",
      "xl",
      "2xl",
      "3xl",
    ]) {
      const meter = document.querySelector(
        `[role="meter"][aria-label="${size} reading"]`,
      );
      expect(meter).toBeTruthy();
      const root = meter!.closest(".dn-base-ui-radial-meter")!;
      expect(root.querySelector(".dn-base-ui-meter-center")).toBeNull();
      expect(
        root.parentElement!.querySelector(".dn-base-ui-text")?.textContent,
      ).toBe(size);
    }
  });
});
