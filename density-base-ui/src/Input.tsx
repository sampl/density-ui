import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";

export type InputProps = BaseInputProps;

export const Input = React.forwardRef<React.ComponentRef<typeof BaseInput>, InputProps>((props, ref) => {
  return <BaseInput ref={ref} {...props} />;
});

Input.displayName = "Input";
