import { Button, Text, View } from "density-ui/react";

const buttonIcon = (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
  >
    <circle cx="8" cy="8" r="5" />
  </svg>
);

export default function ButtonPaddingExample() {
  return (
    <View orientation="horizontal" align="start" gap="lg" wrap>
      <View align="start" width="auto" padding={false}>
        <Text>No padding</Text>
        <Button appearance="outline" padding={false}>
          Save
        </Button>
        <Button appearance="outline" padding={false}>
          {buttonIcon}
          Add item
        </Button>
        <Button
          appearance="outline"
          square
          padding={false}
          aria-label="Add without padding"
        >
          {buttonIcon}
        </Button>
      </View>
      <View align="start" width="auto" padding={false}>
        <Text>With padding</Text>
        <Button appearance="outline" padding>
          Save
        </Button>
        <Button appearance="outline" padding>
          {buttonIcon}
          Add item
        </Button>
        <Button
          appearance="outline"
          square
          padding
          aria-label="Add with padding"
        >
          {buttonIcon}
        </Button>
      </View>
    </View>
  );
}
