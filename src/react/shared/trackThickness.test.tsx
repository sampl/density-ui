import { render, screen } from "@testing-library/react";
import { describe, expect, expectTypeOf, it } from "vitest";
import {
  Avatar,
  MeterLinear,
  MeterRadial,
  Progress,
  Slider,
  type AvatarSize,
  type MeterRadialSize,
  type TrackThickness,
} from "../index";
import type { DensitySize } from "../../core/index";

describe("track thickness", () => {
  it("shares one thickness contract and limits tiny sizes to circular components", () => {
    expectTypeOf<TrackThickness>().toEqualTypeOf<"sm" | "md" | "lg">();
    expectTypeOf<AvatarSize>().toEqualTypeOf<MeterRadialSize>();
    expectTypeOf<React.ComponentProps<typeof Slider>["size"]>().toEqualTypeOf<
      DensitySize | undefined
    >();
    expectTypeOf<
      React.ComponentProps<typeof MeterLinear>["size"]
    >().toEqualTypeOf<DensitySize | undefined>();
  });

  it.each([undefined, "sm", "md", "lg"] as const)(
    "applies %s thickness locally without changing sizes or leaking native props",
    (thickness) => {
      const { container } = render(
        <div data-dn-thickness="lg">
          <MeterLinear
            aria-label="Linear"
            size="xs"
            thickness={thickness}
            value={50}
          />
          <MeterRadial
            aria-label="Radial"
            size="3xs"
            thickness={thickness}
            value={50}
          />
          <Progress
            aria-label="Progress"
            size="sm"
            thickness={thickness}
            value={50}
          />
          <Slider
            aria-label="Slider"
            size="lg"
            thickness={thickness}
            value={50}
          />
        </div>,
      );
      const roots = container.querySelectorAll(
        ".dn-base-ui-meter, .dn-base-ui-progress, .dn-base-ui-slider",
      );
      expect(roots).toHaveLength(4);
      expect(
        Array.from(roots, (root) => root.getAttribute("data-dn-thickness")),
      ).toEqual(Array(4).fill(thickness ?? "sm"));
      expect(
        Array.from(roots, (root) => root.getAttribute("data-dn-size")),
      ).toEqual(["xs", "3xs", "sm", "lg"]);
      expect(container.querySelector("[thickness]")).toBeNull();
      expect(
        screen
          .getByRole("meter", { name: "Radial" })
          .getAttribute("aria-valuenow"),
      ).toBe("50");
    },
  );

  it.each(["3xs", "4xs", "5xs"] as const)(
    "preserves tiny Avatar content at %s",
    (size) => {
      render(
        <Avatar
          alt="Sam"
          fallback="SK"
          size={size}
          childrenStart={<span>Team</span>}
          childrenEnd={<span>Online</span>}
        />,
      );
      const avatar = screen.getByText("SK").parentElement!;
      expect(avatar.getAttribute("data-dn-size")).toBe(size);
      expect(screen.getByText("Team")).toBeTruthy();
      expect(screen.getByText("Online")).toBeTruthy();
    },
  );
});
