import { Table, View } from "density-ui/react";

const columns = [
  { key: "name", header: "Name" },
  { key: "region", header: "Region" },
  { key: "status", header: "Status" },
];

const rows = [
  { name: "api-gateway", region: "us-east-1", status: "Healthy" },
  { name: "auth-service", region: "us-east-1", status: "Healthy" },
  { name: "billing-worker", region: "eu-west-1", status: "Degraded" },
];

export default function TableSizeExample() {
  return (
    <View padding="md">
      <Table size="sm" columns={columns} rows={rows} />
      <Table size="md" columns={columns} rows={rows} />
      <Table size="lg" columns={columns} rows={rows} />
    </View>
  );
}
