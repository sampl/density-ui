import type { TextEmphasis } from "../Text/Text";
import { EmptyAndErrorStatePresentation } from "../../shared/emptyAndErrorStatePresentation";
import type { EmptyAndErrorStatePresentationProps } from "../../shared/emptyAndErrorStatePresentation";

export type EmptyStateEmphasis = TextEmphasis;
export type EmptyStateProps = EmptyAndErrorStatePresentationProps & {
  emphasis?: EmptyStateEmphasis;
};

export function EmptyState({
  title = "No items",
  emphasis = "ghost-tertiary",
  ...props
}: EmptyStateProps) {
  return (
    <EmptyAndErrorStatePresentation
      title={title}
      textEmphasis={emphasis}
      {...props}
    />
  );
}
