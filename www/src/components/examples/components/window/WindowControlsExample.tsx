import { useState } from "react";
import { Button, Skeleton, Text, View, Window } from "density-ui/react";

export default function WindowControlsExample() {
  const [maximized, setMaximized] = useState(false);

  return (
    <View padding="none" gap="lg">
      <Window
        osControls="mac"
        depth={1}
        headerStart={<Button appearance="ghost">Back</Button>}
        headerCenter={
          <View padding="md">
            <Text>Project workspace</Text>
          </View>
        }
        headerEnd={<Button appearance="ghost">Share</Button>}
      >
        <Skeleton style={{ height: "5rem" }} />
      </Window>
      <Window
        osControls="mac"
        trafficLightsColor="gray"
        border="none"
        depth={2}
        header={
          <View padding="md" gap="xs" style={{ minHeight: "5rem" }}>
            <Text>Gray controls</Text>
            <Text emphasis="secondary">The header grows with its content.</Text>
          </View>
        }
      >
        <Skeleton style={{ height: "5rem" }} />
      </Window>
      <Window
        osControls="windows"
        depth={1}
        maximized={maximized}
        onMaximize={() => setMaximized((value) => !value)}
        header={
          <View padding="md" gap="xs" style={{ minHeight: "5rem" }}>
            <Text>Windows workspace</Text>
            <Text emphasis="secondary">Try maximize and restore.</Text>
          </View>
        }
      >
        <Skeleton style={{ height: "5rem" }} />
      </Window>
    </View>
  );
}
