import { useState } from "react";
import { Textarea } from "density-base-ui";

export default function TextareaErrorExample() {
  const [releaseNotes, setReleaseNotes] = useState("");

  return (
    <Textarea
      value={releaseNotes}
      onChange={(event) => {
        setReleaseNotes(event.target.value);
      }}
      errorMessage="Describe the release notes before continuing"
      hint="Visible to collaborators"
      label="Release notes"
    />
  );
}
