import { Legend } from "density-base-ui";

export default function LegendExample() {
  return (
    <Legend
      items={[
        { color: "success", title: "Revenue" },
        { color: "warning", title: "Expenses" },
        { color: "destructive", title: "Returns" },
      ]}
    />
  );
}
