import * as React from "react";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type DensityComponentProps = {
  "density-emphasis"?: DensityEmphasis;
  "density-level"?: DensityLevel;
  "density-presentation"?: DensityPresentation;
  "density-size"?: DensitySize;
};

export type DensityButtonProps = {
  "density-emphasis"?: DensityEmphasis;
  "density-presentation"?: Extract<DensityPresentation, "button">;
  "density-size"?: DensitySize;
};

export type DensityButtonGroupProps = {
  "density-presentation"?: Extract<DensityPresentation, "button-group">;
  "density-size"?: DensitySize;
};

export type DensityCardProps = {
  "density-level"?: DensityLevel;
  "density-presentation"?: Extract<DensityPresentation, "card">;
};

export type DensityInputProps = {
  "density-emphasis"?: DensityEmphasis;
  "density-presentation"?: Extract<DensityPresentation, "input">;
  "density-size"?: DensitySize;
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
      props["density-emphasis"] ??
      defaults?.["density-emphasis"] ??
      "secondary",
    "data-dn-presentation":
      props["density-presentation"] ??
      defaults?.["density-presentation"] ??
      "button",
    "data-dn-size": props["density-size"] ?? defaults?.["density-size"] ?? "md",
  };
}

export function getDensityInputAttributes(
  props: DensityInputProps,
  defaults?: DensityInputProps,
) {
  return {
    "data-dn-emphasis":
      props["density-emphasis"] ?? defaults?.["density-emphasis"] ?? "primary",
    "data-dn-presentation":
      props["density-presentation"] ??
      defaults?.["density-presentation"] ??
      "input",
    "data-dn-size": props["density-size"] ?? defaults?.["density-size"] ?? "md",
  };
}

export function getDensityCardAttributes(
  props: DensityCardProps,
  defaults?: DensityCardProps,
) {
  return {
    "data-dn-level":
      props["density-level"] ?? defaults?.["density-level"] ?? "3",
    "data-dn-presentation":
      props["density-presentation"] ??
      defaults?.["density-presentation"] ??
      "card",
  };
}
