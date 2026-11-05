import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", label: "Open details" }];

export default function DropdownMenuDepthExample() {
  return (
    <View orientation="horizontal" wrap>
      <DropdownMenu trigger={<Button>1</Button>} items={items} depth="1" />
      <DropdownMenu trigger={<Button>2</Button>} items={items} depth="2" />
      <DropdownMenu trigger={<Button>3</Button>} items={items} depth="3" />
      <DropdownMenu trigger={<Button>4</Button>} items={items} depth="4" />
      <DropdownMenu trigger={<Button>5</Button>} items={items} depth="5" />
      <DropdownMenu trigger={<Button>6</Button>} items={items} depth="6" />
      <DropdownMenu trigger={<Button>7</Button>} items={items} depth="7" />
    </View>
  );
}
