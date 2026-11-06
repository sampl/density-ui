import { useState } from "react";
import { EmptyState, Text } from "density-ui/react";

export default function EmptyStateActionExample() {
  const [showSample, setShowSample] = useState(false);
  return showSample ? (
    <Text>Maya Chen · Product designer</Text>
  ) : (
    <EmptyState
      title="No employees"
      subtitle="Show a sample employee to explore this demo."
      action={{
        label: "Show sample employee",
        onClick: () => setShowSample(true),
      }}
    />
  );
}
