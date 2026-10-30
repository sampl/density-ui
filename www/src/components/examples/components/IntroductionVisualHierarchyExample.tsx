import {
  Badge,
  Button,
  Indicator,
  Label,
  Toolbar,
  View,
} from "density-ui/react";

export default function IntroductionVisualHierarchyExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <Toolbar
        aria-label="Project controls"
        size="sm"
        childrenStart={<Label>Project Atlas</Label>}
        childrenEnd={
          <View gap="sm" orientation="horizontal" padding={false}>
            <Button emphasis="ghost-secondary" size="sm" type="button">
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
        <Badge color="warning" emphasis="outline" size="xs">
          Review needed
        </Badge>
        <Label size="xs">3 changes need approval</Label>
      </View>
      <View align="center" gap="sm" orientation="horizontal" padding={false}>
        <Button emphasis="ghost-tertiary" size="xs" type="button">
          Dismiss
        </Button>
        <Button emphasis="secondary" size="md" type="button">
          Review changes
        </Button>
      </View>
    </View>
  );
}
