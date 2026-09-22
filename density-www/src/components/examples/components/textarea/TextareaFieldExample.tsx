import { useState } from "react";
import { Textarea } from "density-base-ui";
export default function TextareaFieldExample() {
  const [notes, setNotes] = useState("");

  return (
    <Textarea
      value={notes}
      onChange={(event) => {
        setNotes(event.target.value);
      }}
      label="Notes"
      hint="Visible to collaborators"
    />
  );
}
