import { useState } from "react";
import { InfoHover, Text, View } from "density-ui/react";

export default function InfoHoverExample() {
  const [open, setOpen] = useState(false);
  return (
    <View padding="md" orientation="horizontal" align="center">
      <Text>Storage used</Text>
      <InfoHover
        tooltip="Includes uploaded files and previous versions."
        aria-label="About storage usage"
        open={open}
        onOpenChange={setOpen}
      />
    </View>
  );
}
