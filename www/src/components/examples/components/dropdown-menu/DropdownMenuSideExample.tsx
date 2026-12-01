import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuSideExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      <DropdownMenu trigger={<Button>top</Button>} items={items} side="top" />
      <DropdownMenu
        trigger={<Button>bottom</Button>}
        items={items}
        side="bottom"
      />
      <DropdownMenu trigger={<Button>left</Button>} items={items} side="left" />
      <DropdownMenu
        trigger={<Button>right</Button>}
        items={items}
        side="right"
      />
      <DropdownMenu
        trigger={<Button>inline-start</Button>}
        items={items}
        side="inline-start"
      />
      <DropdownMenu
        trigger={<Button>inline-end</Button>}
        items={items}
        side="inline-end"
      />
    </View>
  );
}
