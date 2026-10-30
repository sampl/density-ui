import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Progress } from "../../index";

describe("Progress", () => {
  it("renders Density emphasis and size attributes on the root", () => {
    render(
      <Progress emphasis="primary" label="Uploading" size="lg" value={42} />,
    );

    const progress = screen.getByRole("progressbar");
    expect(progress.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(progress.getAttribute("data-dn-size")).toBe("lg");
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

it("keeps secondary's neutral track while outline draws a transparent rail", () => {
  const progressStyles = readFileSync(
    "./src/react/components/Progress/Progress.css",
    "utf8",
  );

  expect(progressStyles).toMatch(
    /\.dn-base-ui-progress\[data-dn-emphasis="outline"\][\s\S]*?\.dn-base-ui-progress-track\s*\{[\s\S]*?background:\s*transparent;[\s\S]*?outline:\s*1px solid var\(--dn-color-border-strong\);/,
  );
  expect(progressStyles).not.toMatch(
    /\.dn-base-ui-progress\[data-dn-emphasis="secondary"\]\s+\.dn-base-ui-progress-track\s*\{/,
  );
});
