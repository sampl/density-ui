import { View } from "density-ui/react";

const sizeValues = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;

export default function LabelTypographyExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      {sizeValues.map((size) => (
        <View
          key={size}
          align="center"
          gap="md"
          layout="grid"
          padding={false}
          style={{
            gridTemplateColumns:
              "3rem minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)",
          }}
        >
          <span data-dn-size="xs">{size}</span>
          <span
            data-dn-emphasis="primary"

            data-dn-size={size}
          >
            Primary label
          </span>
          <span
            data-dn-emphasis="secondary"

            data-dn-size={size}
          >
            Secondary label
          </span>
          <span
            data-dn-emphasis="ghost-secondary"

            data-dn-size={size}
          >
            Ghost secondary label
          </span>
          <span
            data-dn-emphasis="ghost-tertiary"

            data-dn-size={size}
          >
            Ghost tertiary label
          </span>
        </View>
      ))}
    </View>
  );
}
