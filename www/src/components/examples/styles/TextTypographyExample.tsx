import { View } from "density-ui/react";

const sizeValues = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;

export default function TextTypographyExample() {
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
            Primary text
          </span>
          <span
            data-dn-emphasis="secondary"

            data-dn-size={size}
          >
            Secondary text
          </span>
          <span
            data-dn-emphasis="ghost-secondary"

            data-dn-size={size}
          >
            Ghost secondary text
          </span>
          <span
            data-dn-emphasis="ghost-tertiary"

            data-dn-size={size}
          >
            Ghost tertiary text
          </span>
        </View>
      ))}
    </View>
  );
}
