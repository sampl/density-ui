import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type InputEmphasis = DensityEmphasis;
export type InputPresentation = Extract<DensityPresentation, "input">;
export type InputSize = DensitySize;

export type InputProps = BaseInputProps & {
  "density-emphasis"?: InputEmphasis;
  "density-presentation"?: InputPresentation;
  "density-size"?: InputSize;
};

export const Input = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "primary",
    "density-presentation": presentation = "input",
    "density-size": size = "md",
    ...inputProps
  } = props;

  return (
    <BaseInput
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...inputProps}
    />
  );
});

Input.displayName = "Input";
