import { EmptyAndErrorStatePresentation } from "../../shared/emptyAndErrorStatePresentation";
import type { EmptyAndErrorStatePresentationProps } from "../../shared/emptyAndErrorStatePresentation";

export type ErrorStateProps = EmptyAndErrorStatePresentationProps;

export function ErrorState({
  title = "Something went wrong",
  ...props
}: ErrorStateProps) {
  return <EmptyAndErrorStatePresentation title={title} {...props} error />;
}
