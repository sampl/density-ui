import { Button, Table, Text, View, type ButtonProps } from "density-ui/react";

export default function ButtonEmphasisExample({
  disabled,
  selected,
  showFallbackNote = true,
}: Pick<ButtonProps, "disabled" | "selected"> & {
  showFallbackNote?: boolean;
}) {
  const state = { disabled, selected };

  return (
    <View gap="md" padding={false}>
      <Table
        dividers
        columns={[
          { key: "emphasis", header: "Emphasis" },
          { key: "filled", header: "Filled" },
          { key: "outline", header: "Outline" },
          { key: "ghost", header: "Ghost" },
        ]}
        rows={[
          {
            emphasis: "Primary",
            filled: (
              <Button
                {...state}
                appearance="filled"
                emphasis="primary"
                type="button"
              >
                Action
              </Button>
            ),
            outline: (
              <Button
                {...state}
                appearance="outline"
                emphasis="primary"
                type="button"
              >
                Action
              </Button>
            ),
            ghost: (
              <Button
                {...state}
                appearance="ghost"
                emphasis="primary"
                type="button"
              >
                Action
              </Button>
            ),
          },
          {
            emphasis: "Secondary",
            filled: (
              <Button
                {...state}
                appearance="filled"
                emphasis="secondary"
                type="button"
              >
                Action
              </Button>
            ),
            outline: (
              <Button
                {...state}
                appearance="outline"
                emphasis="secondary"
                type="button"
              >
                Action
              </Button>
            ),
            ghost: (
              <Button
                {...state}
                appearance="ghost"
                emphasis="secondary"
                type="button"
              >
                Action
              </Button>
            ),
          },
          {
            emphasis: "Tertiary",
            filled: (
              <Button
                {...state}
                appearance="filled"
                emphasis="tertiary"
                type="button"
              >
                Action
              </Button>
            ),
            outline: (
              <Button
                {...state}
                appearance="outline"
                emphasis="tertiary"
                type="button"
              >
                Action
              </Button>
            ),
            ghost: (
              <Button
                {...state}
                appearance="ghost"
                emphasis="tertiary"
                type="button"
              >
                Action
              </Button>
            ),
          },
        ]}
      />
      {showFallbackNote && (
        <Text emphasis="tertiary" size="sm">
          NOTE: Tertiary filled and outline buttons render the same as their
          corresponding secondary buttons.
        </Text>
      )}
    </View>
  );
}
