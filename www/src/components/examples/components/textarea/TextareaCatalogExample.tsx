import { Textarea } from "density-ui/react";

export default function TextareaCatalogExample() {
  return (
    <div style={{ width: "14rem", maxWidth: "100%" }}>
      <Textarea label="Notes" placeholder="Add context here" rows={2} />
    </div>
  );
}
