import { Button, Drawer, Skeleton, View } from "density-ui/react";

export default function DrawerSizeExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Drawer
        trigger={<Button type="button">2xs</Button>}
        size="2xs"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">xs</Button>}
        size="xs"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">sm</Button>}
        size="sm"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">md</Button>}
        size="md"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">lg</Button>}
        size="lg"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">xl</Button>}
        size="xl"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">2xl</Button>}
        size="2xl"
        title="Title"
      >
        <Skeleton />
      </Drawer>
      <Drawer
        trigger={<Button type="button">3xl</Button>}
        size="3xl"
        title="Title"
      >
        <Skeleton />
      </Drawer>
    </View>
  );
}
