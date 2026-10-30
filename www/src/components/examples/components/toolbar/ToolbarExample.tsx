import { Button, ButtonGroup, Toolbar, View } from "density-ui/react";
import { Redo2, Undo2 } from "lucide-react";

export default function ToolbarExample() {
  return (
    <Toolbar
      aria-label="Document actions"
      childrenStart={
        <ButtonGroup aria-label="Edit history">
          <Button type="button" aria-label="Undo" square>
            <Undo2 aria-hidden="true" size={16} strokeWidth={1.75} />
          </Button>
          <Button type="button" aria-label="Redo" disabled square>
            <Redo2 aria-hidden="true" size={16} strokeWidth={1.75} />
          </Button>
        </ButtonGroup>
      }
      childrenMiddle={<span>My App</span>}
      childrenEnd={
        <View gap="sm" orientation="horizontal" padding={false}>
          <Button type="button">Preview</Button>
          <Button type="button" emphasis="primary">
            Publish
          </Button>
        </View>
      }
    />
  );
}
