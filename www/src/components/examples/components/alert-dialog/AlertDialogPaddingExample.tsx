import { Button, AlertDialog, View } from "density-ui/react";

export default function AlertDialogPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <AlertDialog
        trigger={<Button type="button">None</Button>}
        padding={false}
        title="Alert dialog"
        subtitle="No padding"
      />
      <AlertDialog
        trigger={<Button type="button">Default</Button>}
        padding
        title="Alert dialog"
        subtitle="Default padding"
      />
    </View>
  );
}
