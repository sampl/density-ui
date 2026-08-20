import * as React from "react";
import "./Field.css";

export type FieldOrientation = "vertical" | "horizontal";

export type FieldProps = {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  orientation?: FieldOrientation;
  children: React.ReactElement;
};

type FieldChildProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
};

function mergeIdRefs(...ids: Array<string | undefined>) {
  return ids.filter(Boolean).join(" ") || undefined;
}

export const Field = (props: FieldProps) => {
  const { children, hint, label, orientation = "vertical" } = props;
  const generatedId = React.useId();
  const childProps = children.props as FieldChildProps;
  const controlId = childProps.id ?? `dn-field-${generatedId}`;
  const labelId = label != null ? `${controlId}-label` : undefined;
  const hintId = hint != null ? `${controlId}-hint` : undefined;

  const control = React.cloneElement(children as React.ReactElement<FieldChildProps>, {
    id: controlId,
    "aria-describedby": mergeIdRefs(childProps["aria-describedby"], hintId),
    "aria-labelledby": mergeIdRefs(childProps["aria-labelledby"], labelId),
  });

  return (
    <div className="dn-base-ui-field" data-dn-field-orientation={orientation}>
      {label != null ? (
        <label
          className="dn-base-ui-field-label"
          data-dn-emphasis="primary"
          data-dn-presentation="label"
          htmlFor={controlId}
          id={labelId}
        >
          {label}
        </label>
      ) : null}
      <div className="dn-base-ui-field-control">
        {control}
        {hint != null ? (
          <span
            className="dn-base-ui-field-hint"
            data-dn-emphasis="secondary"
            data-dn-presentation="label"
            id={hintId}
          >
            {hint}
          </span>
        ) : null}
      </div>
    </div>
  );
};

Field.displayName = "Field";
