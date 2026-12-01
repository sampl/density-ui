import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuDepthExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      <DropdownMenu trigger={<Button>-2</Button>} items={items} depth={-2} />
      <DropdownMenu trigger={<Button>-1</Button>} items={items} depth={-1} />
      <DropdownMenu trigger={<Button>0</Button>} items={items} depth={0} />
      <DropdownMenu trigger={<Button>1</Button>} items={items} depth={1} />
      <DropdownMenu trigger={<Button>2</Button>} items={items} depth={2} />
    </View>
  );
}
