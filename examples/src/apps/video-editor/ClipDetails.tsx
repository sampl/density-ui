import { Text, Tooltip, View } from "density-ui/react";
import type { ReactElement } from "react";

export function ClipDetails({
  fileName,
  children,
}: {
  fileName: string;
  children: ReactElement;
}) {
  return (
    <Tooltip
      trigger={children}
      content={
        <View width="auto" gap="xs" padding="none">
          <Text size="xs" fontFamily="mono">
            {fileName}
          </Text>
          <Text size="2xs" emphasis="secondary">
            3840 × 2160
          </Text>
        </View>
      }
    />
  );
}
