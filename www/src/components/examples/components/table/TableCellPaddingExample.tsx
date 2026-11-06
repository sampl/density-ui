import { Table, Text, View } from "density-ui/react";

const columns = [
  { key: "service", header: "Service" },
  { key: "status", header: "Status" },
];
const rows = [{ service: "api-gateway", status: "Healthy" }];

export default function TableCellPaddingExample() {
  return (
    <View>
      <Text>None</Text>
      <Table cellPadding="none" columns={columns} rows={rows} />
      <Text>Extra small</Text>
      <Table cellPadding="xs" columns={columns} rows={rows} />
      <Text>Small</Text>
      <Table cellPadding="sm" columns={columns} rows={rows} />
      <Text>Medium</Text>
      <Table cellPadding="md" columns={columns} rows={rows} />
      <Text>Large</Text>
      <Table cellPadding="lg" columns={columns} rows={rows} />
      <Text>Extra large</Text>
      <Table cellPadding="xl" columns={columns} rows={rows} />
    </View>
  );
}
