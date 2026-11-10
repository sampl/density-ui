import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, expectTypeOf, it } from "vitest";
import { Progress, type ProgressProps } from "../../index";

describe("Progress", () => {
  it("renders Density emphasis and size attributes on the root", () => {
    render(
      <Progress emphasis="primary" label="Uploading" size="lg" value={42} />,
    );

    const progress = screen.getByRole("progressbar");
    expect(progress.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(progress.getAttribute("data-dn-size")).toBe("lg");
  });

  it("supports the shared emphasis tiers", () => {
    expectTypeOf<ProgressProps["emphasis"]>().toEqualTypeOf<
      "primary" | "secondary" | "tertiary" | undefined
    >();
    expectTypeOf<
      "appearance" extends keyof ProgressProps ? true : false
    >().toEqualTypeOf<false>();
  });
});

it("uses a visible neutral track", () => {
  expect(
    readFileSync("./src/react/components/Progress/Progress.css", "utf8"),
  ).toContain("background: var(--dn-color-surface-active)");
});

it("uses a narrow track at smaller sizes", () => {
  const progressStyles = readFileSync(
    "./src/react/components/Progress/Progress.css",
    "utf8",
  );

  expect(progressStyles).toMatch(
    /\.dn-base-ui-progress-track\s*\{[^}]*height:\s*max\(0\.125rem,\s*calc\(var\(--dn-size-current-height\)\s*\*\s*0\.12\)\)/s,
  );
});

it("keeps the same track for all emphasis tiers", () => {
  const progressStyles = readFileSync(
    "./src/react/components/Progress/Progress.css",
    "utf8",
  );

  expect(progressStyles).not.toMatch(
    /\.dn-base-ui-progress\[data-dn-emphasis=[^\]]+\]\s+\.dn-base-ui-progress-track\s*\{/,
  );
});
