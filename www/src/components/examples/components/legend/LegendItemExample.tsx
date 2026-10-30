import { Legend } from "density-ui/react";

export default function LegendItemExample() {
  return (
    <Legend
      items={[
        { color: "success", subtitle: "$12,480", title: "Revenue" },
        { color: "warning", subtitle: "$8,320", title: "Expenses" },
        { color: "destructive", subtitle: "$1,240", title: "Returns" },
      ]}
    />
  );
}
