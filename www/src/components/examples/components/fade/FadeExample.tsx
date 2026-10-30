import { Fade, Skeleton } from "density-ui/react";

export default function FadeExample() {
  return (
    <div
      style={{
        alignContent: "start",
        display: "grid",
        gap: "0.75rem",
        height: "10rem",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Skeleton style={{ height: "2rem", width: "100%" }} />
      <Skeleton style={{ height: "2rem", width: "90%" }} />
      <Skeleton style={{ height: "2rem", width: "95%" }} />
      <Skeleton style={{ height: "2rem", width: "80%" }} />
      <Fade style={{ "--dn-fade-size": "4rem" }} />
    </div>
  );
}
