import * as React from "react";
import type {
  DensityAppearance,
  DensityColor,
  DensityEmphasis,
} from "../../../core/index";
import "./FormActions.css";

export type FormAction = {
  label: React.ReactNode;
  appearance?: DensityAppearance;
  color?: DensityColor;
  emphasis?: DensityEmphasis;
};

export type FormActionsProps = React.HTMLAttributes<HTMLDivElement>;

export const FormActions = React.forwardRef<HTMLDivElement, FormActionsProps>(
  ({ className, ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      className={["dn-base-ui-form-actions", className]
        .filter(Boolean)
        .join(" ")}
    />
  ),
);

FormActions.displayName = "FormActions";
