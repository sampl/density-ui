import * as React from "react";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type DensityComponentProps = {
  emphasis?: DensityEmphasis;
  level?: DensityLevel;
  presentation?: DensityPresentation;
  size?: DensitySize;
};

export type DensityButtonProps = {
  emphasis?: DensityEmphasis;
  presentation?: Extract<DensityPresentation, "button">;
  size?: DensitySize;
};

export type DensityButtonGroupProps = {
  presentation?: Extract<DensityPresentation, "button-group">;
  size?: DensitySize;
};

export type DensityCardProps = {
  level?: DensityLevel;
  presentation?: Extract<DensityPresentation, "card">;
};

export type DensityInputProps = {
  emphasis?: DensityEmphasis;
  presentation?: Extract<DensityPresentation, "input">;
  size?: DensitySize;
};

export type DensityRenderItemState = {
  active?: boolean;
  disabled?: boolean;
  selected?: boolean;
};

export type DensityItemRender<Item> = (
  item: Item,
  state: DensityRenderItemState,
) => React.ReactNode;

export function getDensityButtonAttributes(
  props: DensityButtonProps,
  defaults?: DensityButtonProps,
) {
  return {
    "data-dn-emphasis":
      props["emphasis"] ?? defaults?.["emphasis"] ?? "secondary",
    "data-dn-presentation":
      props["presentation"] ?? defaults?.["presentation"] ?? "button",
    "data-dn-size": props["size"] ?? defaults?.["size"] ?? "md",
  };
}

export function getDensityInputAttributes(
  props: DensityInputProps,
  defaults?: DensityInputProps,
) {
  return {
    "data-dn-emphasis":
      props["emphasis"] ?? defaults?.["emphasis"] ?? "primary",
    "data-dn-presentation":
      props["presentation"] ?? defaults?.["presentation"] ?? "input",
    "data-dn-size": props["size"] ?? defaults?.["size"] ?? "md",
  };
}

export function getDensityCardAttributes(
  props: DensityCardProps,
  defaults?: DensityCardProps,
) {
  return {
    "data-dn-level": props["level"] ?? defaults?.["level"] ?? "3",
    "data-dn-presentation":
      props["presentation"] ?? defaults?.["presentation"] ?? "card",
  };
}
