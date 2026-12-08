import { densityDepths } from "density-ui/core";
import { Button, DropdownMenu, View } from "density-ui/react";

const items = [{ id: "open", title: "Open details" }];

export default function DropdownMenuDepthExample() {
  return (
    <View padding="md" orientation="horizontal" wrap>
      {densityDepths.map((depth) => (
        <DropdownMenu
          key={depth}
          trigger={<Button>{depth}</Button>}
          items={items}
          depth={depth}
        />
      ))}
    </View>
  );
}
