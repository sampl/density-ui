import { Button, Dialog, Skeleton, View } from "density-ui/react";

export default function DialogPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      <Dialog
        trigger={<Button type="button">None</Button>}
        padding="none"
        title="Dialog"
        subtitle="None padding"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">Small</Button>}
        padding="sm"
        title="Dialog"
        subtitle="Small padding"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">Medium</Button>}
        padding="md"
        title="Dialog"
        subtitle="Medium padding"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">Large</Button>}
        padding="lg"
        title="Dialog"
        subtitle="Large padding"
      >
        <Skeleton />
      </Dialog>
    </View>
  );
}
