import { Button, ButtonGroup, Text, Select, View } from "density-ui/react";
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
        <View
          key={size}
          align="center"
          aria-label={`${size} toolbar`}
          border="none"
          columns={["fill", "auto", "fill"]}
          layout="grid"
          size={size}
          style={{ columnGap: "0.5rem" }}
        >
          <View
            orientation="horizontal"
            padding={false}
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
            padding={false}
            style={{ justifySelf: "end", minWidth: 0 }}
            width="auto"
          >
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
          </View>
        </View>
      ))}
    </View>
  );
}
