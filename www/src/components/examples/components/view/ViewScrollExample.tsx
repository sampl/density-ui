import { Skeleton, Switch, View } from "density-ui/react";
import { useState } from "react";

export default function ViewScrollExample() {
  const [scroll, setScroll] = useState(false);

  return (
    <View padding="md">
      <Switch checked={scroll} onCheckedChange={setScroll}>
        Scroll
      </Switch>
      <View
        padding="md"
        depth={0}
        border="border"
        scroll={scroll}
        style={{ height: "10rem", overflow: "hidden" }}
      >
        <View padding="md">
          <Skeleton style={{ width: "100%" }} />
          <Skeleton style={{ width: "80%" }} />
          <Skeleton style={{ width: "90%" }} />
          <Skeleton style={{ width: "70%" }} />
          <Skeleton style={{ width: "95%" }} />
          <Skeleton style={{ width: "75%" }} />
          <Skeleton style={{ width: "85%" }} />
          <Skeleton style={{ width: "65%" }} />
        </View>
      </View>
    </View>
  );
}
