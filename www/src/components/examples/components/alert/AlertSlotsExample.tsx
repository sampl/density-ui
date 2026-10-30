import { Alert, Button } from "density-ui/react";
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
