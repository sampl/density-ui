import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import type { FieldOrientation } from "../Field/Field";
import { RadioGroup } from "../RadioGroup/RadioGroup";

export type RadioEmphasis = DensityEmphasis;
export type RadioSize = DensitySize;

export type RadioItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type RadioProps = React.ComponentPropsWithoutRef<
  typeof BaseRadioGroup
> & {
  items: RadioItem[];
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  emphasis?: RadioEmphasis;
  size?: RadioSize;
};

export const Radio = React.forwardRef<HTMLDivElement, RadioProps>(
  (props, ref) => <RadioGroup ref={ref} {...props} />,
);

Radio.displayName = "Radio";
