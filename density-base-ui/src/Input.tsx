import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";

export type InputPresentation = "input";

export type InputProps = BaseInputProps & {
  "density-presentation"?: InputPresentation;
};

export const Input = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputProps
>((props, ref) => {
  const { "density-presentation": presentation = "input", ...inputProps } =
    props;

  return (
    <BaseInput ref={ref} data-dn-presentation={presentation} {...inputProps} />
  );
});

Input.displayName = "Input";
