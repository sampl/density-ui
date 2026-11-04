import { useState } from "react";
import { Label, MapCompass, View } from "density-ui/react";
import { ArrowLeft } from "lucide-react";

export default function MapCompassRotateExample() {
  const [angle, setAngle] = useState(45);

  return (
    <View align="center" orientation="horizontal" padding={false}>
      <MapCompass angle={angle} label="Map bearing" onRotate={setAngle} />
      <ArrowLeft aria-hidden="true" size={16} />
      <Label>Drag me</Label>
    </View>
  );
}
