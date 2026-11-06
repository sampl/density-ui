import { useState } from "react";
import { Skeleton, Text, Toolbar, View, Window } from "density-ui/react";

export default function WindowControlsExample() {
  const [maximized, setMaximized] = useState(false);

  return (
    <View padding={false} gap="lg">
      <Window
        osControls="mac"
        depth="2"
        header={<Toolbar childrenStart={<Text>Project workspace</Text>} />}
      >
        <Skeleton style={{ height: "5rem" }} />
      </Window>
      <Window
        osControls="mac"
        trafficLightsColor="gray"
        border="none"
        depth="3"
        header={
          <View gap="xs" style={{ minHeight: "5rem" }}>
            <Text>Gray controls</Text>
            <Text emphasis="secondary">The header grows with its content.</Text>
          </View>
        }
      >
        <Skeleton style={{ height: "5rem" }} />
      </Window>
      <Window
        osControls="windows"
        depth="2"
        maximized={maximized}
        onMaximize={() => setMaximized((value) => !value)}
        header={
          <View gap="xs" style={{ minHeight: "5rem" }}>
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
