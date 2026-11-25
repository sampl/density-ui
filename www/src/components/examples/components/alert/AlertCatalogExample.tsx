import { Alert } from "density-ui/react";

export default function AlertCatalogExample() {
  return (
    <div style={{ width: "12rem", maxWidth: "100%" }}>
      <Alert color="destructive" title={<>Upload failed</>} />
    </div>
  );
}
