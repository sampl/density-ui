import * as React from "react";
import type { DensitySize } from "../../../core/index";
import "./Field.css";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldHintPlacement = "label" | "control";
export type FieldControlAlign = "start" | "end";

export type FieldProps = {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  orientation?: FieldOrientation;
  hintPlacement?: FieldHintPlacement;
  controlAlign?: FieldControlAlign;
  size?: DensitySize;
  children: React.ReactElement;
};

type FieldChildProps = {
  id?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
};

function mergeIdRefs(...ids: Array<string | undefined>) {
  return ids.filter(Boolean).join(" ") || undefined;
}

export const Field = (props: FieldProps) => {
  const {
    children,
    errorMessage,
    hint,
    label,
    orientation = "vertical",
    hintPlacement = "control",
    controlAlign = "start",
    size,
  } = props;
  const generatedId = React.useId();
  const childProps = children.props as FieldChildProps;
  const controlId = childProps.id ?? `dn-field-${generatedId}`;
  const labelId = label != null ? `${controlId}-label` : undefined;
  const supportingMessage = errorMessage ?? hint;
  const supportingMessageId =
    supportingMessage != null ? `${controlId}-supporting-message` : undefined;
  const hasError = errorMessage != null;

  const control = React.cloneElement(
    children as React.ReactElement<FieldChildProps>,
    {
      id: controlId,
      "aria-invalid": hasError ? true : childProps["aria-invalid"],
      "aria-describedby": mergeIdRefs(
        childProps["aria-describedby"],
        supportingMessageId,
      ),
      "aria-labelledby": mergeIdRefs(childProps["aria-labelledby"], labelId),
    },
  );

  // Errors stay next to their control even when a settings hint sits by its label.
  const hintByLabel =
    hintPlacement === "label" &&
    orientation === "horizontal" &&
    label != null &&
    !hasError;
  const labelElement =
    label != null ? (
      <label
        className="dn-base-ui-field-label"
        data-dn-emphasis="primary"
        htmlFor={controlId}
        id={labelId}
      >
        {label}
      </label>
    ) : null;
  const supportingElement =
    supportingMessage != null ? (
      <span
        className="dn-base-ui-field-hint"
        data-dn-emphasis={hasError ? undefined : "secondary"}
        id={supportingMessageId}
        role={hasError ? "alert" : undefined}
      >
        {supportingMessage}
      </span>
    ) : null;

  return (
    <div
      className="dn-base-ui-field"
      data-dn-field-orientation={orientation}
      data-dn-field-hint-placement={hintPlacement}
      data-dn-field-control-align={controlAlign}
      data-dn-size={size}
    >
      {hintByLabel ? (
        <div className="dn-base-ui-field-label-content">
          {labelElement}
          {supportingElement}
        </div>
      ) : (
        labelElement
      )}
      <div className="dn-base-ui-field-control">
        {control}
        {hintByLabel ? null : supportingElement}
      </div>
    </div>
  );
};

Field.displayName = "Field";
