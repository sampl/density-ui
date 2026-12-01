import { Table, type TableRow, View } from "density-ui/react";

const columns = [
  { key: "service", header: "Service" },
  { key: "status", header: "Status" },
];
const rows: TableRow[] = [
  {
    service: { content: "api-gateway", padding: "none" },
    status: "Healthy",
  },
  {
    service: "billing-worker",
    status: { content: "Degraded", padding: "md" },
  },
];

export default function TablePaddingExample() {
  return (
    <View padding="md">
      <Table border="border" padding="none" columns={columns} rows={rows} />
      <Table border="border" padding="sm" columns={columns} rows={rows} />
      <Table border="border" padding="md" columns={columns} rows={rows} />
      <Table border="border" padding="lg" columns={columns} rows={rows} />
    </View>
  );
}
