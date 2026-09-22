import { useState } from "react";
import { Input } from "density-base-ui";

export default function InputExample() {
  const [projectName, setProjectName] = useState("");

  return (
    <Input
      value={projectName}
      onChange={(event) => {
        setProjectName(event.target.value);
      }}
      placeholder="Roadmap planning"
    />
  );
}
