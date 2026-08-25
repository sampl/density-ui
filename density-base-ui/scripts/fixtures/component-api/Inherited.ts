import type { SimpleControlProps } from "./SimpleControl";

export type InheritedProps = Omit<SimpleControlProps, "disabled">;

export function Inherited({ size }: InheritedProps) {
  return { size };
}
