import { Alert, Button, View } from "density-ui/react";
import { Info } from "lucide-react";

export default function AlertSlotsExample() {
  return (
    <View gap="md" padding={false}>
      <Alert
        childrenEnd={<Button>Details</Button>}
        title={<>Your profile needs attention</>}
      />
      <Alert
        childrenEnd={<Button>Details</Button>}
        childrenStart={<Info aria-hidden="true" size={16} />}
        title={<>Your profile needs attention</>}
      />
    </View>
  );
}
