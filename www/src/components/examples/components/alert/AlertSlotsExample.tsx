import { Alert, Button, View } from "density-ui/react";
import { Info } from "lucide-react";

export default function AlertSlotsExample() {
  return (
    <View gap="md" padding={false}>
      <Alert childrenEnd={<Button>Details</Button>}>
        Your profile needs attention
      </Alert>
      <Alert
        childrenEnd={<Button>Details</Button>}
        childrenStart={<Info aria-hidden="true" size={16} />}
      >
        Your profile needs attention
      </Alert>
    </View>
  );
}
