import { Table, View } from "density-ui/react";

export default function TablePaddingExample() {
  return (
    <View>
      <Table
        border="border"
        padding
        cellPadding
        columns={[
          { key: "service", header: "Service" },
          { key: "status", header: "Status" },
        ]}
        rows={[
          {
            service: { content: "api-gateway", padding: false },
            status: "Healthy",
          },
          {
            service: "billing-worker",
            status: { content: "Degraded", padding: true },
          },
        ]}
      />
      <Table
        border="border"
        cellPadding
        columns={[
          { key: "service", header: "Service" },
          { key: "status", header: "Status" },
        ]}
        rows={[
          {
            service: { content: "api-gateway", padding: false },
            status: "Healthy",
          },
          {
            service: "billing-worker",
            status: { content: "Degraded", padding: true },
          },
        ]}
      />
      <Table
        border="border"
        padding
        columns={[
          { key: "service", header: "Service" },
          { key: "status", header: "Status" },
        ]}
        rows={[
          {
            service: { content: "api-gateway", padding: false },
            status: "Healthy",
          },
          {
            service: "billing-worker",
            status: { content: "Degraded", padding: true },
          },
        ]}
      />
      <Table
        border="border"
        columns={[
          { key: "service", header: "Service" },
          { key: "status", header: "Status" },
        ]}
        rows={[
          {
            service: { content: "api-gateway", padding: false },
            status: "Healthy",
          },
          {
            service: "billing-worker",
            status: { content: "Degraded", padding: true },
          },
        ]}
      />
    </View>
  );
}
