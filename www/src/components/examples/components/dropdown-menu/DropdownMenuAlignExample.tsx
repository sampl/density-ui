import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuAlignExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      <DropdownMenu
        trigger={<Button>start</Button>}
        items={items}
        align="start"
      />
      <DropdownMenu
        trigger={<Button>center</Button>}
        items={items}
        align="center"
      />
      <DropdownMenu trigger={<Button>end</Button>} items={items} align="end" />
    </View>
  );
}
