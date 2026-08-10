import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import type {
  DensityEmphasis,
  DensitySize,
} from "density-css/contract";
import { Item } from "./Item";
import "./Select.css";

export type SelectButtonEmphasis = DensityEmphasis;
export type SelectButtonSize = DensitySize;

export type SelectItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type SelectProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Root
> & {
  items: SelectItem[];
  placeholder?: React.ReactNode;
  triggerLabel?: React.ReactNode;
  indicator?: React.ReactNode;
  icon?: React.ReactNode;
  renderItem?: (item: SelectItem) => React.ReactNode;
  "density-emphasis"?: SelectButtonEmphasis;
  "density-size"?: SelectButtonSize;
};

export const Select = (props: SelectProps) => {
  const {
    items,
    placeholder,
    triggerLabel,
    indicator = "✓",
    icon = "⌄",
    renderItem,
    "density-emphasis": emphasis = "secondary",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseSelect.Root {...rootProps}>
      <Item
        as={BaseSelect.Trigger}
        title={
          <>
            {triggerLabel}
            <BaseSelect.Value placeholder={placeholder} />
          </>
        }
        childrenEnd={<BaseSelect.Icon>{icon}</BaseSelect.Icon>}
        density-emphasis={emphasis}
        density-size={size}
      />
      <BaseSelect.Portal>
        <BaseSelect.Positioner className="dn-base-ui-select-positioner">
          <BaseSelect.Popup className="dn-base-ui-select-popup">
            <BaseSelect.List className="dn-base-ui-select-list">
              {items.map((item) => (
                <Item
                  as={BaseSelect.Item}
                  key={item.value}
                  title={
                    <BaseSelect.ItemText className="dn-base-ui-select-text">
                      {renderItem ? renderItem(item) : item.label}
                    </BaseSelect.ItemText>
                  }
                  childrenStart={
                    <BaseSelect.ItemIndicator className="dn-base-ui-select-indicator">
                      {indicator}
                    </BaseSelect.ItemIndicator>
                  }
                  value={item.value}
                  disabled={item.disabled}
                  className="dn-base-ui-select-item"
                  density-emphasis="ghost"
                  density-size={size}
                />
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
};

Select.displayName = "Select";
