import { CameraPreview } from "density-ui/react";
import cameraStill from "./camera-still.svg?url";

export default function CameraPreviewExample() {
  return (
    <CameraPreview
      image={<img src={cameraStill} alt="Mountains beside a lake" />}
      title="Trail camera"
      subtitle="Archive still"
      style={{ width: 240, maxWidth: "100%" }}
    />
  );
}
