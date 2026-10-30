import { ScrollArea, Skeleton } from "density-ui/react";

export default function ScrollAreaExample() {
  return (
    <ScrollArea style={{ height: 180, width: "100%" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          paddingRight: "1rem",
        }}
      >
        <Skeleton style={{ width: "100%" }} />
        <Skeleton style={{ width: "80%" }} />
        <Skeleton style={{ width: "90%" }} />
        <Skeleton style={{ width: "65%" }} />
        <Skeleton style={{ width: "85%" }} />
        <Skeleton style={{ width: "70%" }} />
        <Skeleton style={{ width: "95%" }} />
        <Skeleton style={{ width: "75%" }} />
      </div>
    </ScrollArea>
  );
}
