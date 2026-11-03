import { Select } from "density-ui/react";

export default function SelectCatalogExample() {
  return (
    <Select
      aria-label="Report cadence"
      defaultValue="weekly"
      emphasis="secondary"
      items={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
      ]}
    />
  );
}
