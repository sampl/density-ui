import type * as React from "react";

export type ExternalControlProps = React.HTMLAttributes<HTMLDivElement> & {
  value?: string;
  defaultValue?: string;
};

export function ExternalControl({ defaultValue, value }: ExternalControlProps) {
  return { defaultValue, value };
}
