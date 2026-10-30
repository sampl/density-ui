import { Table } from "density-ui/react";

export default function TableExample() {
  return (
    <Table
      dividers
      columns={[
        { key: "name", header: "Name" },
        { key: "region", header: "Region" },
        { key: "status", header: "Status" },
      ]}
      rows={[
        { name: "api-gateway", region: "us-east-1", status: "Healthy" },
        { name: "auth-service", region: "us-east-1", status: "Healthy" },
        { name: "billing-worker", region: "eu-west-1", status: "Degraded" },
      ]}
    />
  );
}
