import { Button, Popover, Skeleton, View } from "density-ui/react";

export default function PopoverPaddingExample() {
  return (
    <View gap="md" orientation="horizontal" padding="none" wrap>
      <Popover
        padding="none"
        trigger={<Button type="button">None</Button>}
        title="None"
        subtitle="Popover content with padding."
      >
        <Skeleton />
      </Popover>
      <Popover
        padding="sm"
        trigger={<Button type="button">Small</Button>}
        title="Small"
        subtitle="Popover content with padding."
      >
        <Skeleton />
      </Popover>
      <Popover
        padding="md"
        trigger={<Button type="button">Medium</Button>}
        title="Medium"
        subtitle="Popover content with padding."
      >
        <Skeleton />
      </Popover>
      <Popover
        padding="lg"
        trigger={<Button type="button">Large</Button>}
        title="Large"
        subtitle="Popover content with padding."
      >
        <Skeleton />
      </Popover>
    </View>
  );
}
