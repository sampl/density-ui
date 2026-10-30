export type SimpleControlProps = {
  /** Visible size. */
  size: "small" | "large";
  disabled?: boolean;
};

export function SimpleControl({ disabled = false, size }: SimpleControlProps) {
  return { disabled, size };
}
