import { TriangleAlert } from "lucide-react";
import { ErrorState } from "density-ui/react";

export default function ErrorStateExample() {
  return (
    <ErrorState
      icon={<TriangleAlert size={24} aria-hidden="true" />}
      title="Unable to load employees"
      subtitle="Please try again in a moment."
    />
  );
}
