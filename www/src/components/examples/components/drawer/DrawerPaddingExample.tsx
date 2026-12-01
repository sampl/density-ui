import { Button, Drawer, Skeleton, View } from "density-ui/react";

export default function DrawerPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      <Drawer
        padding="none"
        trigger={<Button type="button">None padding</Button>}
      >
        <Skeleton />
      </Drawer>
      <Drawer
        padding="sm"
        trigger={<Button type="button">Small padding</Button>}
      >
        <Skeleton />
      </Drawer>
      <Drawer
        padding="md"
        trigger={<Button type="button">Medium padding</Button>}
      >
        <Skeleton />
      </Drawer>
      <Drawer
        padding="lg"
        trigger={<Button type="button">Large padding</Button>}
      >
        <Skeleton />
      </Drawer>
    </View>
  );
}
