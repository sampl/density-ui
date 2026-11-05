import { MeterLinear, MeterRadial, type MeterItem } from "density-ui/react";
import "./MeterCatalogPreviews.css";

const storageItems: MeterItem[] = [
  { label: "Apps", value: 35, color: "chart-1" },
  { label: "Photos", value: 25, color: "chart-2" },
  { label: "Documents", value: 10, color: "chart-3" },
];

const storageValueText = "70% used: apps 35%, photos 25%, documents 10%";

export function MeterLinearCatalogPreview() {
  return (
    <MeterLinear
      aria-label="Linear storage usage"
      aria-valuetext={storageValueText}
      className="meter-catalog-preview"
      items={storageItems}
      style={{ width: 160, maxWidth: "100%" }}
    />
  );
}

export function MeterRadialCatalogPreview() {
  return (
    <MeterRadial
      aria-label="Radial storage usage"
      aria-valuetext={storageValueText}
      className="meter-catalog-preview"
      items={storageItems}
      style={{ width: 80, maxWidth: "100%" }}
    />
  );
}
