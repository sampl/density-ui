import { Button, Dialog, Skeleton, View } from "density-ui/react";

export default function DialogPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Dialog
        trigger={<Button type="button">None</Button>}
        padding={false}
        title="Dialog"
        subtitle="No padding"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">Default</Button>}
        padding
        title="Dialog"
        subtitle="Default padding"
      >
        <Skeleton />
      </Dialog>
    </View>
  );
}
