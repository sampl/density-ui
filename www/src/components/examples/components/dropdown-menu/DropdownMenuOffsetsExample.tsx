import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuOffsetsExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      <DropdownMenu
        trigger={<Button>Side offset</Button>}
        items={items}
        sideOffset={8}
      />
      <DropdownMenu
        trigger={<Button>Align offset</Button>}
        items={items}
        alignOffset={16}
      />
    </View>
  );
}
