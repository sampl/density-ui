import { Button, Fade, ScrollArea, Table, Text, View } from "density-ui/react";
import { MoreHorizontal } from "lucide-react";
import { useId, useState } from "react";
import "./clipping-example.css";

const label = "Quarterly infrastructure maintenance schedule";
const exampleWidth = { maxInlineSize: "14rem" };

function FadedLabel({
  id,
  expanded = false,
}: {
  id?: string;
  expanded?: boolean;
}) {
  return (
    <View
      id={id}
      flex="fill"
      padding="none"
      style={{ position: "relative", overflow: "clip" }}
    >
      <Text as="div" wrap={expanded}>
        {label}
      </Text>
      {!expanded && (
        <Fade
          aria-hidden="true"
          depth={-1}
          direction="fade-out-right"
          size="1.5rem"
        />
      )}
    </View>
  );
}

export default function ClippingExample() {
  const [expanded, setExpanded] = useState(false);
  const previewId = useId();

  return (
    <Table
      aria-label="Clipping strategies"
      className="clipping-example-table"
      padding="lg"
      scroll={false}
      columns={[
        { key: "strategy", header: "Strategy", rowHeader: true },
        { key: "example", header: "Example" },
      ]}
      rows={[
        {
          strategy: "Wrap",
          example: (
            <View padding="md" border depth={-1} style={exampleWidth}>
              <Text as="div" wrap>
                {label}
              </Text>
            </View>
          ),
        },
        {
          strategy: "Hard edge",
          example: (
            <View padding="md" border depth={-1} style={exampleWidth}>
              <Text as="div" wrap={false} style={{ overflow: "clip" }}>
                {label}
              </Text>
            </View>
          ),
        },
        {
          strategy: "Ellipsis",
          example: (
            <View padding="md" border depth={-1} style={exampleWidth}>
              <Text
                as="div"
                wrap={false}
                style={{ overflow: "hidden", textOverflow: "ellipsis" }}
              >
                {label}
              </Text>
            </View>
          ),
        },
        {
          strategy: "Scroll with a fade",
          example: (
            <View
              padding="md"
              role="region"
              aria-label="Scroll with a fade"
              border
              depth={-1}
              style={exampleWidth}
            >
              <ScrollArea orientation="horizontal" showFades fadeDepth={-1}>
                <Text
                  as="div"
                  wrap={false}
                  style={{ paddingBlockEnd: "0.5rem" }}
                >
                  {label}
                </Text>
              </ScrollArea>
            </View>
          ),
        },
        {
          strategy: "Clip with a fade",
          example: (
            <View
              padding="md"
              role="region"
              aria-label="Clip with a fade"
              orientation="horizontal"
              border
              depth={-1}
              style={exampleWidth}
            >
              <FadedLabel />
            </View>
          ),
        },
        {
          strategy: "Clip with a fade and disclosure",
          example: (
            <View
              padding="md"
              role="region"
              aria-label="Clip with a fade and disclosure"
              orientation="horizontal"
              align="center"
              gap="xs"
              border
              depth={-1}
              style={exampleWidth}
            >
              <FadedLabel id={previewId} expanded={expanded} />
              <Button
                type="button"
                appearance="ghost"
                square
                aria-label={expanded ? "Show less" : "Read more"}
                aria-expanded={expanded}
                aria-controls={previewId}
                onClick={() => setExpanded((value) => !value)}
              >
                <MoreHorizontal aria-hidden="true" size={16} />
              </Button>
            </View>
          ),
        },
      ]}
    />
  );
}
