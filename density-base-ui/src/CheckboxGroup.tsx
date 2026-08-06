import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";

export type CheckboxGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckboxGroup
>;

export const CheckboxGroup = React.forwardRef<
  React.ComponentRef<typeof BaseCheckboxGroup>,
  CheckboxGroupProps
>((props, ref) => {
  return <BaseCheckboxGroup ref={ref} {...props} />;
});

CheckboxGroup.displayName = "CheckboxGroup";
