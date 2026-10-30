import { Button, ButtonGroup, View } from "density-ui/react";

export default function ButtonGroupColorExample() {
  return (
    <View padding={false}>
      <ButtonGroup aria-label="Publish actions" color="success">
        <Button type="button">Preview</Button>
        <Button type="button">Publish</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Risk actions" color="warning">
        <Button type="button">Pause</Button>
        <Button type="button">Escalate</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Delete actions" color="destructive">
        <Button type="button">Archive</Button>
        <Button type="button">Delete</Button>
      </ButtonGroup>
    </View>
  );
}
