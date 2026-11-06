import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ToggleGroupProps as BaseToggleGroupProps } from "@base-ui/react/toggle-group";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import { Toggle } from "../Toggle/Toggle";
import { View } from "../View/View";
import "./ToggleGroup.css";

export type ToggleGroupSize = DensitySize;
export type ToggleGroupEmphasis = DensityEmphasis;

export type ToggleGroupItem<Value extends string = string> = {
  value: Value;
  label: React.ReactNode;
  disabled?: boolean;
  "aria-label"?: string;
};

export type ToggleGroupProps<Value extends string = string> = Omit<
  BaseToggleGroupProps<Value>,
  "children"
> & {
  items: ToggleGroupItem<Value>[];
  emphasis?: ToggleGroupEmphasis;
  size?: ToggleGroupSize;
};

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => {
    const {
      items,
      emphasis,
      size,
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
        data-dn-size={size}
        data-dn-emphasis={emphasis}
        orientation={orientation}
        render={
          <View
            orientation={orientation}
            padding={false}
            style={{ width: "fit-content" }}
          />
        }
        {...groupProps}
      >
        {items.map((item) => (
          <Toggle
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            aria-label={item["aria-label"]}
            emphasis={emphasis}
          >
            {item.label}
          </Toggle>
        ))}
      </BaseToggleGroup>
    );
  },
);

ToggleGroup.displayName = "ToggleGroup";
