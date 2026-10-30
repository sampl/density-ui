import { useState } from "react";
import { Input } from "density-ui/react";

export default function InputErrorExample() {
  const [projectCode, setProjectCode] = useState("");

  return (
    <Input
      value={projectCode}
      onChange={(event) => {
        setProjectCode(event.target.value);
      }}
      errorMessage="Enter a valid project code."
      hint="Use the short code people already recognize."
      label="Project code"
    />
  );
}
