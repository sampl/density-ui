import { Table, View } from "density-ui/react";

const columns = [
  { key: "service", header: "Service" },
  { key: "status", header: "Status" },
];
const rows = [
  {
    service: { content: "api-gateway", padding: false },
    status: "Healthy",
  },
  {
    service: "billing-worker",
    status: { content: "Degraded", padding: true },
  },
];

export default function TablePaddingExample() {
  return (
    <View>
      <Table border="border" padding columns={columns} rows={rows} />
      <Table border="border" padding={false} columns={columns} rows={rows} />
    </View>
  );
}
