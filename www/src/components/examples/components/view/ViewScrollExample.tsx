import { Skeleton, Text, View } from "density-ui/react";

export default function ViewScrollExample() {
  return (
    <View gap="lg" padding="md">
      {(["vertical", "horizontal", "both"] as const).map((scroll) => (
        <View key={scroll}>
          <Text>
            {scroll === "both"
              ? "Both axes"
              : scroll === "vertical"
                ? "Vertical scrolling"
                : "Horizontal scrolling"}
          </Text>
          <View
            border="border"
            depth={0}
            orientation="horizontal"
            overflow="hidden"
            scroll={scroll}
            style={{ height: "8rem", maxWidth: "24rem" }}
          >
            <View
              columns={2}
              layout="grid"
              padding="md"
              style={{
                width: scroll === "vertical" ? "100%" : "36rem",
                height: scroll === "horizontal" ? "100%" : "16rem",
              }}
            >
              {Array.from({ length: 8 }, (_, index) => (
                <Skeleton key={index} />
              ))}
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
