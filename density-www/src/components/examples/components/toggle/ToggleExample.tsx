import { useState } from "react";
import { Toggle } from "density-base-ui";
import { Star } from "lucide-react";

export default function ToggleExample() {
  const [pressed, setPressed] = useState(false);

  return (
    <Toggle pressed={pressed} onPressedChange={setPressed}>
      <Star
        aria-hidden="true"
        fill={pressed ? "currentColor" : "none"}
        size={16}
        strokeWidth={1.75}
      />
      {pressed ? "Unstar" : "Star"}
    </Toggle>
  );
}
