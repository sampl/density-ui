import { Button, Dialog, Skeleton, View } from "density-ui/react";

export default function DialogSizeExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Dialog
        trigger={<Button type="button">2xs</Button>}
        size="2xs"
        title="Dialog"
        subtitle="Extra extra small"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">xs</Button>}
        size="xs"
        title="Dialog"
        subtitle="Extra small"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">sm</Button>}
        size="sm"
        title="Dialog"
        subtitle="Small"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">md</Button>}
        size="md"
        title="Dialog"
        subtitle="Medium"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">lg</Button>}
        size="lg"
        title="Dialog"
        subtitle="Large"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">xl</Button>}
        size="xl"
        title="Dialog"
        subtitle="Extra large"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">2xl</Button>}
        size="2xl"
        title="Dialog"
        subtitle="Extra extra large"
      >
        <Skeleton />
      </Dialog>
      <Dialog
        trigger={<Button type="button">3xl</Button>}
        size="3xl"
        title="Dialog"
        subtitle="Three extra large"
      >
        <Skeleton />
      </Dialog>
    </View>
  );
}
