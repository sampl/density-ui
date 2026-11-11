import { Text, Table, View } from "density-ui/react";

const columns = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name" },
  { key: "region", header: "Region" },
  { key: "status", header: "Status" },
  { key: "cpu", header: "CPU" },
  { key: "memory", header: "Memory" },
  { key: "uptime", header: "Uptime" },
  { key: "owner", header: "Owner" },
  { key: "created", header: "Created" },
  { key: "tags", header: "Tags" },
];

const rows = [
  {
    id: "i-0a1b2c",
    name: "api-gateway",
    region: "us-east-1",
    status: "Healthy",
    cpu: "12%",
    memory: "1.2 GB",
    uptime: "42d",
    owner: "platform",
    created: "2026-01-04",
    tags: "prod, edge",
  },
  {
    id: "i-1d2e3f",
    name: "auth-service",
    region: "us-east-1",
    status: "Healthy",
    cpu: "8%",
    memory: "0.9 GB",
    uptime: "42d",
    owner: "platform",
    created: "2026-01-04",
    tags: "prod",
  },
  {
    id: "i-4a5b6c",
    name: "billing-worker",
    region: "eu-west-1",
    status: "Degraded",
    cpu: "63%",
    memory: "2.4 GB",
    uptime: "3d",
    owner: "billing",
    created: "2026-03-19",
    tags: "prod, batch",
  },
  {
    id: "i-7d8e9f",
    name: "cache-node",
    region: "us-west-2",
    status: "Offline",
    cpu: "0%",
    memory: "0 GB",
    uptime: "0d",
    owner: "platform",
    created: "2025-11-02",
    tags: "staging",
  },
];

export default function TableScrollExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <View align="start" gap="xs" padding={false}>
        <Text as="div" emphasis="secondary" size="sm">
          Default scrollbar (visible on hover)
        </Text>
        <div style={{ width: "100%", maxWidth: "420px" }}>
          <Table columns={columns} rows={rows} style={{ maxHeight: "7rem" }} />
        </div>
      </View>
      <View align="start" gap="xs" padding={false}>
        <Text as="div" emphasis="secondary" size="sm">
          Always-visible scrollbar
        </Text>
        <div style={{ width: "100%", maxWidth: "420px" }}>
          <Table
            scrollbarVisibility="always"
            columns={columns}
            rows={rows}
            style={{ maxHeight: "7rem" }}
          />
        </div>
      </View>
    </View>
  );
}
