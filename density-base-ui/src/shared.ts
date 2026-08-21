import * as React from "react";
import type {
  DensityColor,
  DensityEmphasis,
  DensityDepth,
  DensitySize,
} from "density-css/contract";

export type DensityComponentProps = {
  emphasis?: DensityEmphasis;
  depth?: DensityDepth;
  size?: DensitySize;
};

export type DensityButtonProps = {
  color?: DensityColor;
  emphasis?: DensityEmphasis;
  size?: DensitySize;
};

export type DensityButtonGroupProps = {
  color?: DensityColor;
  size?: DensitySize;
};

export type DensityCardProps = {
  depth?: DensityDepth;
};

export type DensityInputProps = {
  emphasis?: DensityEmphasis;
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
    "data-dn-color": props["color"] ?? defaults?.["color"],
    "data-dn-emphasis": props["emphasis"] ?? defaults?.["emphasis"],
    "data-dn-clickable": "",
    "data-dn-size": props["size"] ?? defaults?.["size"],
  };
}

export function getDensityInputAttributes(
  props: DensityInputProps,
  defaults?: DensityInputProps,
) {
  return {
    "data-dn-emphasis": props["emphasis"] ?? defaults?.["emphasis"],
    "data-dn-typable": "",
    "data-dn-size": props["size"] ?? defaults?.["size"],
  };
}

export function getDensityCardAttributes(
  props: DensityCardProps,
  defaults?: DensityCardProps,
) {
  return {
    "data-dn-depth": props["depth"] ?? defaults?.["depth"] ?? "1",
  };
}
