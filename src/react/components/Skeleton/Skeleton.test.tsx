import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { Skeleton, type SkeletonProps } from "../../index";

describe("Skeleton", () => {
  it("renders as a decorative, static placeholder by default", () => {
    const { container } = render(<Skeleton />);
    const skeleton = container.querySelector(".dn-base-ui-skeleton");

    expect(skeleton?.tagName).toBe("SPAN");
    expect(skeleton?.getAttribute("aria-hidden")).toBe("true");
    expect(skeleton?.getAttribute("data-dn-pulse")).toBe("false");
  });

  it("does not accept or render children", () => {
    // @ts-expect-error Skeleton is decorative and has no child-content API.
    const invalidSkeleton = <Skeleton>Loading</Skeleton>;
    const { container } = render(
      <Skeleton {...({ children: "Loading" } as unknown as SkeletonProps)} />,
    );

    expect(invalidSkeleton).toBeTruthy();
    expect(container.textContent).toBe("");
  });

  it("supports pulsing placeholders and explicit sizes", () => {
    const { container } = render(<Skeleton pulse size="lg" />);
    const skeleton = container.querySelector(".dn-base-ui-skeleton");

    expect(skeleton?.getAttribute("data-dn-pulse")).toBe("true");
    expect(skeleton?.getAttribute("data-dn-size")).toBe("lg");
  });

  it("uses the depth-responsive translucent skeleton token", () => {
    expect(
      readFileSync("./src/react/components/Skeleton/Skeleton.css", "utf8"),
    ).toContain("background: var(--dn-color-skeleton-translucent);");
  });

  it("forwards its ref and native span attributes", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Skeleton ref={ref} className="custom-skeleton" id="loading-name" />,
    );

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current?.classList.contains("dn-base-ui-skeleton")).toBe(true);
    expect(ref.current?.classList.contains("custom-skeleton")).toBe(true);
    expect(ref.current?.getAttribute("id")).toBe("loading-name");
  });
});
