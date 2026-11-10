import type * as React from "react";
import type { DensitySize } from "../../core/index";
import { Text, type TextEmphasis } from "../components/Text/Text";
import { Button } from "../components/Button/Button";
import "./emptyAndErrorStatePresentation.css";

export type StateAction = {
  label: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
};

export type EmptyAndErrorStatePresentationProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: StateAction;
  size?: DensitySize;
};

export function EmptyAndErrorStatePresentation({
  title,
  subtitle,
  description,
  icon,
  action,
  size,
  error = false,
  textEmphasis,
}: EmptyAndErrorStatePresentationProps & {
  error?: boolean;
  textEmphasis?: TextEmphasis;
}) {
  return (
    <div
      className="dn-base-ui-state"
      data-dn-size={size}
      role={error ? "alert" : "status"}
    >
      {icon != null && <div className="dn-base-ui-state-icon">{icon}</div>}
      <Text title emphasis={textEmphasis}>
        {title}
      </Text>
      {(subtitle ?? description) != null && (
        <Text
          className="dn-base-ui-state-description"
          emphasis={textEmphasis ?? "secondary"}
        >
          {subtitle ?? description}
        </Text>
      )}
      {action && (
        <Button
          appearance={error ? "outline" : "filled"}
          emphasis={error ? "tertiary" : "secondary"}
          color={error ? "destructive" : undefined}
          disabled={action.disabled}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
