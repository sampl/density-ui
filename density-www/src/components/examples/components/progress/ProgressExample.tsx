import { Progress } from "density-base-ui";

export default function ProgressExample() {
  return (
    <div style={{ width: "100%" }}>
      <Progress aria-label="Import progress" value={64} />
    </div>
  );
}
