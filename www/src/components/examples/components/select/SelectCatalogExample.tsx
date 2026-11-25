import { Select } from "density-ui/react";

export default function SelectCatalogExample() {
  return (
    <Select
      aria-label="Report cadence"
      defaultValue="weekly"
      appearance="filled"
      emphasis="secondary"
      items={[
        { value: "daily", title: "Daily" },
        { value: "weekly", title: "Weekly" },
        { value: "monthly", title: "Monthly" },
      ]}
    />
  );
}
