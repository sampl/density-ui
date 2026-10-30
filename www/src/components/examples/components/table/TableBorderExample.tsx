import { Table } from "density-ui/react";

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

export default function TableBorderExample() {
  return <Table border="border" columns={columns} rows={rows} />;
}
