import { useRef } from "react";
import {
  Button,
  Text,
  View,
  type ViewOverflow,
  type ViewProps,
} from "density-ui/react";

function tiles(labels: readonly string[], width?: string) {
  return labels.map((label) => (
    <View
      depth={1}
      flex={width ? "fixed" : undefined}
      key={label}
      padding="sm"
      style={width ? { width } : undefined}
      width="auto"
    >
      <Text wrap={false}>{label}</Text>
    </View>
  ));
}

const overflowNotes: Record<ViewOverflow, string> = {
  visible: "Content extends past the border.",
  hidden: "Clips content. Code can still scroll it.",
  clip: "Clips content and disables scrolling.",
  auto: "Scrolls when the content overflows.",
  scroll: "Requests scrollbars even when content fits.",
};

function OverflowFixture({
  axis,
  props,
  mode,
}: {
  axis: "overflow" | "overflowX" | "overflowY";
  props: ViewProps;
  mode: ViewOverflow;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const horizontal = axis !== "overflowY";
  const vertical = axis !== "overflowX";
  const canUserScroll = mode === "auto" || mode === "scroll";

  function scrollToEnd() {
    const area = viewport.current;
    if (!area) return;
    if (horizontal) area.scrollLeft = area.scrollWidth;
    if (vertical) area.scrollTop = area.scrollHeight;
  }

  return (
    <View gap="xs" padding="none" style={{ maxWidth: "22rem" }}>
      <View
        columns={canUserScroll ? 2 : 1}
        gap="sm"
        layout="grid"
        padding="none"
      >
        <View
          gap="xs"
          padding="none"
          style={{
            minHeight: mode === "visible" && vertical ? "6rem" : undefined,
          }}
        >
          {canUserScroll ? <Text size="xs">Overflowing content</Text> : null}
          <View
            {...props}
            aria-label="Native overflow sample"
            border="border"
            depth={-1}
            padding="none"
            ref={viewport}
            role="group"
            style={{
              width:
                mode === "visible" && horizontal
                  ? "min(62.5%, 10rem)"
                  : "min(100%, 10rem)",
              height: "3rem",
            }}
            tabIndex={canUserScroll ? 0 : undefined}
          >
            <View
              columns={horizontal ? 2 : 1}
              flex="fixed"
              gap="2xs"
              layout="grid"
              padding="sm"
              rows={vertical ? ["fill", "fill"] : ["fill"]}
              style={{
                width: horizontal ? "160%" : "100%",
                height: vertical ? "6rem" : "3rem",
              }}
            >
              {tiles(
                horizontal && vertical ? ["A", "B", "C", "D"] : ["A", "B"],
              )}
            </View>
          </View>
        </View>
        {canUserScroll ? (
          <View gap="xs" padding="none">
            <Text size="xs">Fitting content</Text>
            <View
              {...props}
              border="border"
              depth={-1}
              padding="sm"
              style={{ width: "min(100%, 10rem)", height: "3rem" }}
            >
              <Text>A</Text>
            </View>
          </View>
        ) : null}
      </View>
      <Text emphasis="secondary" size="sm">
        {overflowNotes[mode]}
      </Text>
      {mode === "hidden" || mode === "clip" ? (
        <View align="start" padding="none">
          <Button onClick={scrollToEnd} size="sm">
            Scroll to end
          </Button>
        </View>
      ) : null}
    </View>
  );
}

export function ViewPreviewFixture({
  label,
  props,
}: {
  label: string;
  props: ViewProps;
}) {
  switch (label) {
    case "alignContent":
    case "justifyItems":
      return (
        <View
          {...props}
          aria-label={
            label === "alignContent"
              ? "Grid content alignment sample"
              : "Grid item alignment sample"
          }
          border="border"
          columns={2}
          gap="sm"
          layout="grid"
          padding="md"
          role="group"
          style={{ maxWidth: "22rem", height: "12rem" }}
        >
          {tiles(["A", "B", "C", "D"])}
        </View>
      );
    case "scroll": {
      const scroll = props.scroll;
      const horizontal = scroll === "horizontal" || scroll === "both";
      const vertical =
        scroll === true || scroll === "vertical" || scroll === "both";
      return (
        <View
          {...props}
          border="border"
          overflow="hidden"
          padding="none"
          style={{ maxWidth: "18rem", height: "6rem" }}
        >
          <View
            columns={2}
            layout="grid"
            padding="sm"
            style={{
              width: horizontal ? "30rem" : "100%",
              height: vertical ? "12rem" : "100%",
            }}
          >
            {tiles(["Plan", "Design", "Build", "Ship"])}
          </View>
        </View>
      );
    }
    case "align":
      return (
        <View
          padding="md"
          {...props}
          aria-label="Cross-axis alignment sample"
          border="border"
          gap="sm"
          orientation="horizontal"
          role="group"
          style={{ maxWidth: "22rem", minHeight: "4.75rem" }}
        >
          <View depth={1} padding="sm" width="auto">
            <Text size="sm">Small</Text>
          </View>
          <View depth={1} padding="sm" width="auto">
            <Text size="xl">Large</Text>
          </View>
        </View>
      );
    case "flex":
      return (
        <View
          padding="md"
          aria-label="Flex sizing sample"
          border="border"
          gap="sm"
          orientation="horizontal"
          role="group"
          style={{ maxWidth: "24rem" }}
        >
          {["Files", "Project activity"].map((name) => (
            <View
              depth={1}
              flex={props.flex}
              key={name}
              padding="sm"
              width="auto"
            >
              <Text>{name}</Text>
            </View>
          ))}
        </View>
      );
    case "gap":
    case "justify":
      return (
        <View
          padding="md"
          {...props}
          border="border"
          orientation="horizontal"
          style={{ maxWidth: "24rem" }}
        >
          {tiles(["A", "B", "C"])}
        </View>
      );
    case "layout":
      return (
        <View
          padding="md"
          {...props}
          border="border"
          columns={2}
          gap="xs"
          orientation="horizontal"
          rows={["auto", "auto"]}
          style={{ maxWidth: "18rem" }}
        >
          {tiles(["A", "B", "C"])}
        </View>
      );
    case "orientation":
      return (
        <View
          padding="md"
          {...props}
          border="border"
          gap="xs"
          style={{ maxWidth: "18rem" }}
        >
          {tiles(["A", "B", "C"])}
        </View>
      );
    case "wrap":
      return (
        <View padding="none" style={{ maxWidth: "19rem", overflowX: "auto" }}>
          <View
            padding="md"
            {...props}
            border="border"
            gap="xs"
            orientation="horizontal"
            style={{ width: "min(100%, 12rem)" }}
          >
            {tiles(["A", "B", "C"], "4.5rem")}
          </View>
        </View>
      );
    case "overflow":
    case "overflowX":
    case "overflowY": {
      const mode = props[label];
      return mode ? (
        <OverflowFixture axis={label} mode={mode} props={props} />
      ) : null;
    }
    case "padding":
      return (
        <View
          padding="md"
          {...props}
          border="border"
          style={{ maxWidth: "16rem" }}
        >
          <View depth={1} padding="sm">
            <Text>Content edge</Text>
          </View>
        </View>
      );
    case "radius":
      return (
        <View
          padding="md"
          {...props}
          align="center"
          border="border"
          depth={1}
          justify="center"
          style={{ width: "min(100%, 9rem)", height: "3.5rem" }}
        >
          <Text>Rounded surface</Text>
        </View>
      );
    case "emphasis":
    case "size":
      return (
        <View
          padding="md"
          {...props}
          align="start"
          border="border"
          style={{ maxWidth: "16rem" }}
        >
          <Text>Project details</Text>
          <Button>Open project</Button>
        </View>
      );
    case "hoverVisibility":
      return (
        <View
          border="border"
          padding="none"
          style={{ maxWidth: "16rem", minHeight: "2.75rem" }}
        >
          <View {...props} padding="sm">
            <Text>Project details</Text>
          </View>
        </View>
      );
    case "depth":
      return (
        <View
          padding="md"
          {...props}
          border="border"
          style={{ maxWidth: "16rem" }}
        >
          <Text>Project details</Text>
        </View>
      );
    case "empty":
    case "loading":
      return (
        <View
          padding="md"
          {...props}
          border="border"
          style={{ maxWidth: "22rem", minHeight: "5rem" }}
        >
          <Text>Project activity</Text>
        </View>
      );
    case "showReturnToBottom":
    case "scrollbarVisibility":
      return (
        <>
          {props.showReturnToBottom ? (
            <Text emphasis="secondary" size="sm">
              Focus the scroll area and press Home to reveal the return button.
            </Text>
          ) : null}
          {props.scrollbarVisibility === "hover" ? (
            <Text emphasis="secondary" size="sm">
              Hover or focus the scroll area to show the scrollbar.
            </Text>
          ) : null}
          <View padding="md" {...props} />
        </>
      );
    default:
      return <View padding="md" {...props} />;
  }
}
