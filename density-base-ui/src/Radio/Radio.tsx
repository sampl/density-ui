import * as React from "react";
import { RadioGroup, type RadioGroupProps } from "../RadioGroup/RadioGroup";

export type RadioProps = RadioGroupProps;

export const Radio = React.forwardRef<HTMLDivElement, RadioProps>(
  (props, ref) => <RadioGroup ref={ref} {...props} />,
);

Radio.displayName = "Radio";
