import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ToggleGroupProps as BaseToggleGroupProps } from "@base-ui/react/toggle-group";
import type { DensitySize } from "../../../core/index";
import {
  Toggle,
  type ToggleAppearance,
  type ToggleEmphasis,
} from "../Toggle/Toggle";
import { View } from "../View/View";
import "./ToggleGroup.css";

export type ToggleGroupSize = DensitySize;
export type ToggleGroupAppearance = ToggleAppearance;
export type ToggleGroupEmphasis = ToggleEmphasis;

export type ToggleGroupItem<Value extends string = string> = {
  value: Value;
  label: React.ReactNode;
  disabled?: boolean;
  emphasis?: ToggleGroupEmphasis;
  "aria-label"?: string;
};

export type ToggleGroupProps<Value extends string = string> = Omit<
  BaseToggleGroupProps<Value>,
  "children"
> & {
  items: ToggleGroupItem<Value>[];
  appearance?: ToggleGroupAppearance;
  emphasis?: ToggleGroupEmphasis;
  size?: ToggleGroupSize;
  square?: boolean;
};

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => {
    const {
      items,
      appearance,
      emphasis,
      size,
      square,
      orientation = "horizontal",
      className,
      ...groupProps
    } = props;

    return (
      <BaseToggleGroup
        ref={ref}
        className={["dn-base-ui-toggle-group", className]
          .filter(Boolean)
          .join(" ")}
        data-dn-appearance={appearance}
        data-dn-size={size}
        data-dn-emphasis={emphasis}
        orientation={orientation}
        render={
          <View orientation={orientation} style={{ width: "fit-content" }} />
        }
        {...groupProps}
      >
        {items.map((item) => (
          <Toggle
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            square={square}
            aria-label={item["aria-label"]}
            appearance={appearance}
            emphasis={item.emphasis ?? emphasis}
          >
            {item.label}
          </Toggle>
        ))}
      </BaseToggleGroup>
    );
  },
);

ToggleGroup.displayName = "ToggleGroup";
