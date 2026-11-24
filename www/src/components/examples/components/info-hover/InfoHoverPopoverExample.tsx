import { useState } from "react";
import { Button, InfoHover, Text, View } from "density-ui/react";

export default function InfoHoverPopoverExample() {
  const [open, setOpen] = useState(false);
  return (
    <InfoHover
      aria-label="About retention"
      title="Retention"
      subtitle="Keep the versions you need."
      popover={
        <View padding={false}>
          <Text>Review the documentation for more information.</Text>
          <Button
            nativeButton={false}
            render={<a href="/docs/components/info-hover/" />}
          >
            Read the docs
          </Button>
        </View>
      }
      open={open}
      onOpenChange={setOpen}
    />
  );
}
