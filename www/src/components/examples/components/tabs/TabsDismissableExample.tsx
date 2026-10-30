import { Tabs } from "density-ui/react";
import { useState } from "react";

const initialItems = [
  { id: "readme", label: "README.md", dismissable: true },
  { id: "package", label: "package.json", dismissable: true },
  { id: "config", label: "config.ts", dismissable: true },
];

export default function TabsDismissableExample() {
  const [items, setItems] = useState(initialItems);
  const [value, setValue] = useState(initialItems[0].id);

  const dismissTab = (dismissedItemId: string) => {
    const dismissedItemIndex = items.findIndex(
      (item) => item.id === dismissedItemId,
    );
    const remainingItems = items.filter((item) => item.id !== dismissedItemId);

    setItems(remainingItems);

    if (dismissedItemId === value && remainingItems.length > 0) {
      setValue(remainingItems[Math.max(0, dismissedItemIndex - 1)].id);
    }
  };

  return (
    <Tabs
      aria-label="Open files"
      items={items}
      onItemDismiss={dismissTab}
      onValueChange={setValue}
      value={value}
    />
  );
}
