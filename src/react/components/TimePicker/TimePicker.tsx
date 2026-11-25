import * as React from "react";
import {
  NativePicker,
  type NativePickerProps,
} from "../../shared/NativePicker";

export type TimePickerProps = NativePickerProps;

export const TimePicker: React.ForwardRefExoticComponent<
  TimePickerProps & React.RefAttributes<HTMLInputElement>
> = React.forwardRef<HTMLInputElement, TimePickerProps>(
  function TimePicker(props, ref) {
    return <NativePicker {...props} ref={ref} inputType="time" />;
  },
);
