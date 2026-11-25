import * as React from "react";
import {
  NativePicker,
  type NativePickerProps,
} from "../../shared/NativePicker";

export type DatePickerProps = NativePickerProps;

export const DatePicker: React.ForwardRefExoticComponent<
  DatePickerProps & React.RefAttributes<HTMLInputElement>
> = React.forwardRef<HTMLInputElement, DatePickerProps>(
  function DatePicker(props, ref) {
    return <NativePicker {...props} ref={ref} inputType="date" />;
  },
);
