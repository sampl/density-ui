import { useState } from "react";
import { Textarea } from "density-ui/react";

export default function TextareaExample() {
  const [context, setContext] = useState("");

  return (
    <Textarea
      value={context}
      onChange={(event) => {
        setContext(event.target.value);
      }}
      placeholder="Add the important context here."
      rows={4}
    />
  );
}
