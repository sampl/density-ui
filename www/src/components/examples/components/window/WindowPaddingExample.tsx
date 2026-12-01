import { Skeleton, Window } from "density-ui/react";

export default function WindowPaddingExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.75rem",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <Window padding="none" style={{ aspectRatio: "3 / 2" }}>
        <Skeleton style={{ flex: 1 }} />
      </Window>
      <Window padding="sm" style={{ aspectRatio: "3 / 2" }}>
        <Skeleton style={{ flex: 1 }} />
      </Window>
      <Window padding="md" style={{ aspectRatio: "3 / 2" }}>
        <Skeleton style={{ flex: 1 }} />
      </Window>
      <Window padding="lg" style={{ aspectRatio: "3 / 2" }}>
        <Skeleton style={{ flex: 1 }} />
      </Window>
    </div>
  );
}
