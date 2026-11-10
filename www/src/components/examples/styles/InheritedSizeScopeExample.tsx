import {
  Button,
  ButtonGroup,
  Text,
  Select,
  Toolbar,
  View,
} from "density-ui/react";
import { MoreHorizontal, Redo2, Undo2 } from "lucide-react";

const toolbarSizes = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
] as const;

const viewOptions = [
  { label: "Table", value: "table" },
  { label: "Board", value: "board" },
];

export default function InheritedSizeScopeExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      {toolbarSizes.map((size) => (
        <Toolbar
          key={size}
          aria-label={`${size} toolbar`}
          size={size}
          childrenStart={
            <ButtonGroup aria-label="Edit history" size={size}>
              <Button type="button" aria-label="Undo" square>
                <Undo2 aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button type="button" aria-label="Redo" square>
                <Redo2 aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
            </ButtonGroup>
          }
          childrenMiddle={<Text>Document toolbar</Text>}
          childrenEnd={
            <View gap="sm" orientation="horizontal" padding={false}>
              <Select
                aria-label="View"
                defaultValue="table"
                items={viewOptions}
                size={size}
              />
              <Button
                type="button"
                aria-label="More options"
                appearance="ghost"
                emphasis="primary"
                square
              >
                <MoreHorizontal
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                />
              </Button>
            </View>
          }
        />
      ))}
    </View>
  );
}
