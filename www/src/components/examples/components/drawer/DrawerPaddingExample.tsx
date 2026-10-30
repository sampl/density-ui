import { Button, Drawer, Skeleton, View } from "density-ui/react";

export default function DrawerPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Drawer
        trigger={<Button type="button">No padding</Button>}
        padding={false}
      >
        <Skeleton />
      </Drawer>
      <Drawer trigger={<Button type="button">Default padding</Button>}>
        <Skeleton />
      </Drawer>
    </View>
  );
}
