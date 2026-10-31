import { Button, Toast, View } from "density-ui/react";
import { Check } from "lucide-react";

export default function ToastChildrenStartExample() {
  return (
    <View gap="md" padding={false}>
      <Toast title="File uploaded" childrenEnd={<Button>View</Button>} />
      <Toast
        childrenStart={<Check aria-hidden="true" size={16} />}
        childrenEnd={<Button>View</Button>}
        title="File uploaded"
      />
    </View>
  );
}
