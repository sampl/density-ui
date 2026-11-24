import { useState } from "react";
import { Ruler, Text, View } from "density-ui/react";

export default function RulerCursorExample() {
  const [cursor, setCursor] = useState<number | null>(80);
  return (
    <View padding={false}>
      <Ruler
        length={240}
        unitsPerPixel={1}
        cursor={cursor}
        onCursorChange={setCursor}
      />
      <Text>
        {cursor === null
          ? "Move over the ruler"
          : `Position ${Math.round(cursor)}`}
      </Text>
    </View>
  );
}
