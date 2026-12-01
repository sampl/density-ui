import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuPaddingExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      <DropdownMenu
        trigger={<Button>None padding</Button>}
        items={items}
        padding="none"
      />
      <DropdownMenu
        trigger={<Button>Small padding</Button>}
        items={items}
        padding="sm"
      />
      <DropdownMenu
        trigger={<Button>Medium padding</Button>}
        items={items}
        padding="md"
      />
      <DropdownMenu
        trigger={<Button>Large padding</Button>}
        items={items}
        padding="lg"
      />
    </View>
  );
}
