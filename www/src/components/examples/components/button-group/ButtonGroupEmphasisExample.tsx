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
        <Button emphasis="outline">Left</Button>
        <Button emphasis="outline">Center</Button>
        <Button emphasis="outline">Right</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost text alignment">
        <Button emphasis="ghost-primary">Left</Button>
        <Button emphasis="ghost-primary">Center</Button>
        <Button emphasis="ghost-primary">Right</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost secondary text alignment">
        <Button emphasis="ghost-secondary">Left</Button>
        <Button emphasis="ghost-secondary">Center</Button>
        <Button emphasis="ghost-secondary">Right</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost tertiary text alignment">
        <Button emphasis="ghost-tertiary">Left</Button>
        <Button emphasis="ghost-tertiary">Center</Button>
        <Button emphasis="ghost-tertiary">Right</Button>
      </ButtonGroup>
    </View>
  );
}
