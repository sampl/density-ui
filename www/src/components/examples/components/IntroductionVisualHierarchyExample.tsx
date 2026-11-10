import {
  Badge,
  Button,
  Indicator,
  Text,
  Toolbar,
  View,
} from "density-ui/react";

export default function IntroductionVisualHierarchyExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <Toolbar
        aria-label="Project controls"
        size="sm"
        childrenStart={<Text>Project Atlas</Text>}
        childrenEnd={
          <View gap="sm" orientation="horizontal" padding={false}>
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
        }
      />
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
