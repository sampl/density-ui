import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";
import type { DensityPresentation, DensitySize } from "density-css/contract";

export type InputPresentation = Extract<DensityPresentation, "input">;
export type InputSize = DensitySize;

export type InputProps = BaseInputProps & {
  "density-presentation"?: InputPresentation;
  "density-size"?: InputSize;
};

export const Input = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputProps
>((props, ref) => {
  const {
    "density-presentation": presentation = "input",
    "density-size": size = "md",
    ...inputProps
  } = props;

  return (
    <BaseInput
      ref={ref}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...inputProps}
    />
  );
});

Input.displayName = "Input";
