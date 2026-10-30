import { useState } from "react";

import { View } from "density-ui/react";

export default function ClickableExample() {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <View align="start" padding={false}>
      <button
        type="button"
        aria-pressed={isSelected}
        data-dn-clickable
        data-selected={isSelected ? "" : undefined}
        data-dn-emphasis="secondary"
        onClick={() => setIsSelected((currentValue) => !currentValue)}
      >
        {isSelected ? "Selected" : "Select item"}
      </button>
    </View>
  );
}
