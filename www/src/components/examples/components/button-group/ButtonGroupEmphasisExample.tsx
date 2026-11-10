import { Button, ButtonGroup, View } from "density-ui/react";

export default function ButtonGroupEmphasisExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ButtonGroup aria-label="Primary text alignment">
        <Button emphasis="primary">Left</Button>
        <Button emphasis="primary">Center</Button>
        <Button emphasis="primary">Right</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Secondary text alignment">
        <Button emphasis="secondary">Left</Button>
        <Button emphasis="secondary">Center</Button>
        <Button emphasis="secondary">Right</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Outline text alignment">
        <Button appearance="outline" emphasis="primary">
          Left
        </Button>
        <Button appearance="outline" emphasis="primary">
          Center
        </Button>
        <Button appearance="outline" emphasis="primary">
          Right
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost text alignment">
        <Button appearance="ghost" emphasis="primary">
          Left
        </Button>
        <Button appearance="ghost" emphasis="primary">
          Center
        </Button>
        <Button appearance="ghost" emphasis="primary">
          Right
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost secondary text alignment">
        <Button appearance="ghost" emphasis="secondary">
          Left
        </Button>
        <Button appearance="ghost" emphasis="secondary">
          Center
        </Button>
        <Button appearance="ghost" emphasis="secondary">
          Right
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost tertiary text alignment">
        <Button appearance="ghost" emphasis="tertiary">
          Left
        </Button>
        <Button appearance="ghost" emphasis="tertiary">
          Center
        </Button>
        <Button appearance="ghost" emphasis="tertiary">
          Right
        </Button>
      </ButtonGroup>
    </View>
  );
}
