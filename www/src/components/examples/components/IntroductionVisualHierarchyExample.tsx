import { Badge, Button, Indicator, Text, View } from "density-ui/react";

export default function IntroductionVisualHierarchyExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <View
        align="center"
        aria-label="Project controls"
        border="none"
        justify="between"
        orientation="horizontal"
        size="sm"
        style={{ columnGap: "0.5rem" }}
      >
        <Text>Project Atlas</Text>
        <View gap="sm" orientation="horizontal" padding={false} width="auto">
          <Button
            appearance="ghost"
            emphasis="secondary"
            size="sm"
            type="button"
          >
            Preview
          </Button>
          <Button color="success" emphasis="primary" size="sm" type="button">
            Publish
          </Button>
        </View>
      </View>
      <View align="center" gap="sm" orientation="horizontal">
        <Indicator color="warning" />
        <Badge
          color="warning"
          appearance="outline"
          emphasis="primary"
          size="xs"
        >
          Review needed
        </Badge>
        <Text size="xs">3 changes need approval</Text>
      </View>
      <View align="center" gap="sm" orientation="horizontal" padding={false}>
        <Button appearance="ghost" emphasis="tertiary" size="xs" type="button">
          Dismiss
        </Button>
        <Button emphasis="secondary" size="md" type="button">
          Review changes
        </Button>
      </View>
    </View>
  );
}
