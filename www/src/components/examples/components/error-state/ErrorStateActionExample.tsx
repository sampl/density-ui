import { useState } from "react";
import { ErrorState, Text } from "density-ui/react";

export default function ErrorStateActionExample() {
  const [recovered, setRecovered] = useState(false);
  return recovered ? (
    <Text>Employees loaded in this demo.</Text>
  ) : (
    <ErrorState
      title="Unable to load employees"
      action={{ label: "Try again", onClick: () => setRecovered(true) }}
    />
  );
}
