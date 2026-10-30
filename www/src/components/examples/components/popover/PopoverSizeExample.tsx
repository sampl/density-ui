import { Button, Popover, Skeleton, View } from "density-ui/react";
export default function PopoverSizeExample() {
  return (
    <View gap="md" orientation="horizontal" padding={false} wrap>
      <Popover
        size="2xs"
        trigger={<Button type="button">2xs</Button>}
        title="2xs popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="xs"
        trigger={<Button type="button">xs</Button>}
        title="xs popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="sm"
        trigger={<Button type="button">sm</Button>}
        title="sm popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="md"
        trigger={<Button type="button">md</Button>}
        title="md popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="lg"
        trigger={<Button type="button">lg</Button>}
        title="lg popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="xl"
        trigger={<Button type="button">xl</Button>}
        title="xl popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="2xl"
        trigger={<Button type="button">2xl</Button>}
        title="2xl popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
      <Popover
        size="3xl"
        trigger={<Button type="button">3xl</Button>}
        title="3xl popover"
        subtitle="Compact overlay content."
      >
        <Skeleton />
      </Popover>
    </View>
  );
}
