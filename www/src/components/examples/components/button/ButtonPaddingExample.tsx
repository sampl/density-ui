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
    <View padding="md" orientation="horizontal" align="start" gap="lg" wrap>
      <View align="start" width="auto" padding="none">
        <Text>None</Text>
        <Button appearance="outline" padding="none">
          Save
        </Button>
        <Button appearance="outline" padding="none">
          {buttonIcon}
          Add item
        </Button>
        <Button
          appearance="outline"
          square
          padding="none"
          aria-label="Add with none padding"
        >
          {buttonIcon}
        </Button>
      </View>
      <View align="start" width="auto" padding="none">
        <Text>Small</Text>
        <Button appearance="outline" padding="sm">
          Save
        </Button>
        <Button appearance="outline" padding="sm">
          {buttonIcon}
          Add item
        </Button>
        <Button
          appearance="outline"
          square
          padding="sm"
          aria-label="Add with small padding"
        >
          {buttonIcon}
        </Button>
      </View>
      <View align="start" width="auto" padding="none">
        <Text>Medium</Text>
        <Button appearance="outline" padding="md">
          Save
        </Button>
        <Button appearance="outline" padding="md">
          {buttonIcon}
          Add item
        </Button>
        <Button
          appearance="outline"
          square
          padding="md"
          aria-label="Add with medium padding"
        >
          {buttonIcon}
        </Button>
      </View>
      <View align="start" width="auto" padding="none">
        <Text>Large</Text>
        <Button appearance="outline" padding="lg">
          Save
        </Button>
        <Button appearance="outline" padding="lg">
          {buttonIcon}
          Add item
        </Button>
        <Button
          appearance="outline"
          square
          padding="lg"
          aria-label="Add with large padding"
        >
          {buttonIcon}
        </Button>
      </View>
    </View>
  );
}
