import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", label: "Open details" }];

export default function DropdownMenuPaddingExample() {
  return (
    <View orientation="horizontal" wrap>
      <DropdownMenu
        trigger={<Button>No padding</Button>}
        items={items}
        padding={false}
      />
      <DropdownMenu
        trigger={<Button>With padding</Button>}
        items={items}
        padding
      />
    </View>
  );
}
