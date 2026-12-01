import { Table, Text, View } from "density-ui/react";

const columns = [
  { key: "service", header: "Service" },
  { key: "status", header: "Status" },
];
const rows = [{ service: "api-gateway", status: "Healthy" }];

export default function TableCellPaddingExample() {
  return (
    <View padding="md">
      <Text>None</Text>
      <Table padding="none" columns={columns} rows={rows} />
      <Text>Small</Text>
      <Table padding="sm" columns={columns} rows={rows} />
      <Text>Medium</Text>
      <Table padding="md" columns={columns} rows={rows} />
      <Text>Large</Text>
      <Table padding="lg" columns={columns} rows={rows} />
    </View>
  );
}
