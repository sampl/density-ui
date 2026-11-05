import { Badge } from "density-ui/react";
import { Check } from "lucide-react";

export default function BadgeIconOnlyExample() {
  return (
    <Badge
      role="img"
      aria-label="Complete"
      childrenStart={<Check aria-hidden="true" strokeWidth={1.75} />}
    />
  );
}
