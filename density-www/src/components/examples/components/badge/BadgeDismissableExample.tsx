import { Badge } from "density-base-ui";

export default function BadgeDismissableExample() {
  return (
    <Badge dismissable onDismiss={() => undefined}>
      Draft
    </Badge>
  );
}
