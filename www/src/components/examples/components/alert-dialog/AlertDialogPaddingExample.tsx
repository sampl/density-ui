import { Button, AlertDialog, View } from "density-ui/react";

export default function AlertDialogPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      <AlertDialog
        trigger={<Button type="button">None</Button>}
        padding="none"
        title="Alert dialog"
        subtitle="None padding"
      />
      <AlertDialog
        trigger={<Button type="button">Small</Button>}
        padding="sm"
        title="Alert dialog"
        subtitle="Small padding"
      />
      <AlertDialog
        trigger={<Button type="button">Medium</Button>}
        padding="md"
        title="Alert dialog"
        subtitle="Medium padding"
      />
      <AlertDialog
        trigger={<Button type="button">Large</Button>}
        padding="lg"
        title="Alert dialog"
        subtitle="Large padding"
      />
    </View>
  );
}
