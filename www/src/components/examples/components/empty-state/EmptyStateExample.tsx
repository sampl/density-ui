import { Users } from "lucide-react";
import { EmptyState } from "density-ui/react";

export default function EmptyStateExample() {
  return (
    <EmptyState
      icon={<Users size={24} aria-hidden="true" />}
      title="No employees found"
      subtitle="Try another name or department."
    />
  );
}
