import { Badge } from "density-ui/react";

export default function BadgeDismissableExample() {
  return (
    <Badge dismissable onDismiss={() => undefined}>
      Draft
    </Badge>
  );
}
