import { Alert, Button } from "density-base-ui";
import { Info } from "lucide-react";

export default function AlertSlotsExample() {
  return (
    <Alert
      childrenEnd={<Button>Details</Button>}
      childrenStart={<Info aria-hidden="true" size={16} />}
    >
      Your profile needs attention
    </Alert>
  );
}
