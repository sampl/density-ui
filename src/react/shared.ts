import * as React from "react";
import type {
  DensityAppearance,
  DensityColor,
  DensityEmphasis,
  DensityDepth,
  DensitySize,
} from "../core/index";

export type DensityComponentProps = {
  emphasis?: DensityEmphasis;
  depth?: DensityDepth;
  size?: DensitySize;
};

export type DensityButtonProps = {
  appearance?: DensityAppearance;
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
  appearance?: DensityAppearance;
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
    "data-dn-appearance": props["appearance"] ?? defaults?.["appearance"],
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
    "data-dn-appearance": props["appearance"] ?? defaults?.["appearance"],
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
