import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuSizeExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      <DropdownMenu trigger={<Button>2xs</Button>} items={items} size="2xs" />
      <DropdownMenu trigger={<Button>xs</Button>} items={items} size="xs" />
      <DropdownMenu trigger={<Button>sm</Button>} items={items} size="sm" />
      <DropdownMenu trigger={<Button>md</Button>} items={items} size="md" />
      <DropdownMenu trigger={<Button>lg</Button>} items={items} size="lg" />
      <DropdownMenu trigger={<Button>xl</Button>} items={items} size="xl" />
      <DropdownMenu trigger={<Button>2xl</Button>} items={items} size="2xl" />
      <DropdownMenu trigger={<Button>3xl</Button>} items={items} size="3xl" />
    </View>
  );
}
