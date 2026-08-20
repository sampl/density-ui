import { type ReactNode } from "react";
import { Close } from "../Close/Close";
import "./Alert.css";

export type AlertProps = {
  children: ReactNode;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  dismissable?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Alert({
  children,
  childrenStart,
  childrenEnd,
  dismissable = false,
  open = true,
  onOpenChange,
}: AlertProps) {
  if (!open) return null;

  return (
    <div className="dn-base-ui-alert" role="status">
      {childrenStart && (
        <div className="dn-base-ui-alert__start">{childrenStart}</div>
      )}
      <div className="dn-base-ui-alert__content">{children}</div>
      {childrenEnd && (
        <div className="dn-base-ui-alert__end">{childrenEnd}</div>
      )}
      {dismissable && (
        <Close emphasis="ghost-primary" onClick={() => onOpenChange?.(false)} />
      )}
    </div>
  );
}
