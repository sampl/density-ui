import { Button, Popover, Skeleton, View } from "density-ui/react";

export default function PopoverPaddingExample() {
  return (
    <View gap="md" orientation="horizontal" padding={false} wrap>
      <Popover padding={false} trigger={<Button type="button">None</Button>}>
        <Skeleton />
      </Popover>
      <Popover
        trigger={<Button type="button">Padding enabled</Button>}
        title="Padding enabled"
        subtitle="Popover content with padding."
      >
        <Skeleton />
      </Popover>
    </View>
  );
}
