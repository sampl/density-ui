import {
  MeterRadial,
  Text,
  View,
  type MeterRadialSize,
} from "density-ui/react";

const sizes: MeterRadialSize[] = [
  "5xs",
  "4xs",
  "3xs",
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
];

export default function MeterRadialSizeExample() {
  return (
    <View padding="md" gap="xl" orientation="horizontal" wrap>
      {sizes.map((size) => (
        <View key={size} width="auto" align="center">
          <Text size="sm">{size}</Text>
          <MeterRadial aria-label={`${size} reading`} size={size} value={64} />
        </View>
      ))}
    </View>
  );
}
