import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { Checkbox } from "./Checkbox";
import type { CheckboxProps } from "./Checkbox";

export type CheckboxGroupItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type CheckboxGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckboxGroup
> & {
  items?: CheckboxGroupItem[];
  renderItem?: (item: CheckboxGroupItem) => React.ReactNode;
  checkboxProps?: Omit<CheckboxProps, "value" | "children" | "label">;
};

export const CheckboxGroup = React.forwardRef<
  React.ComponentRef<typeof BaseCheckboxGroup>,
  CheckboxGroupProps
>((props, ref) => {
  const { children, items, renderItem, checkboxProps, ...groupProps } = props;

  return (
    <BaseCheckboxGroup ref={ref} {...groupProps}>
      {children ??
        items?.map((item) => (
          <Checkbox
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            {...checkboxProps}
          >
            {renderItem ? renderItem(item) : item.label}
          </Checkbox>
        ))}
    </BaseCheckboxGroup>
  );
});

CheckboxGroup.displayName = "CheckboxGroup";
