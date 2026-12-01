import { Button, ButtonGroup, Text, Select, View } from "density-ui/react";
import { Redo2, Undo2 } from "lucide-react";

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
  { title: "Table", value: "table" },
  { title: "Board", value: "board" },
];

export default function InheritedSizeScopeExample() {
  return (
    <View align="stretch" gap="md" padding="none">
      {toolbarSizes.map((size) => (
        <View
          padding="md"
          key={size}
          align="center"
          aria-label={`${size} toolbar`}
          border="none"
          columns={["fill", "auto", "fill"]}
          depth={1}
          layout="grid"
          size={size}
          style={{ columnGap: "0.5rem" }}
        >
          <View
            orientation="horizontal"
            padding="none"
            style={{ justifySelf: "start", minWidth: 0 }}
            width="auto"
          >
            <ButtonGroup aria-label="Edit history" size={size}>
              <Button type="button" aria-label="Undo" square>
                <Undo2 aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button type="button" aria-label="Redo" square>
                <Redo2 aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
            </ButtonGroup>
          </View>
          <Text style={{ justifySelf: "center", minWidth: 0 }}>
            Document toolbar
          </Text>
          <View
            orientation="horizontal"
            padding="none"
            style={{ justifySelf: "end", minWidth: 0 }}
            width="auto"
          >
            <Select
              aria-label="View"
              appearance="filled"
              defaultValue="table"
              emphasis="secondary"
              items={viewOptions}
              size={size}
            />
          </View>
        </View>
      ))}
    </View>
  );
}
