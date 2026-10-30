import { Button, ButtonGroup, View } from "density-ui/react";

export default function ButtonGroupSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ButtonGroup size="2xs">
        <Button>2xs</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="xs">
        <Button>xs</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="sm">
        <Button>sm</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="md">
        <Button>md</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="lg">
        <Button>lg</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="xl">
        <Button>xl</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="2xl">
        <Button>2xl</Button>
        <Button>Group</Button>
      </ButtonGroup>
      <ButtonGroup size="3xl">
        <Button>3xl</Button>
        <Button>Group</Button>
      </ButtonGroup>
    </View>
  );
}
