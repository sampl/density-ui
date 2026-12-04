import { Table, Text, View } from "density-ui/react";

export const verticalAlignColumns = [
  { key: "service", header: "Service" },
  { key: "details", header: "Details" },
  { key: "status", header: "Status" },
];

export const verticalAlignRows = [
  {
    service: "Gateway",
    details: (
      <View gap="none">
        <Text>Public API</Text>
        <Text emphasis="secondary">Maya Chen</Text>
      </View>
    ),
    status: "Healthy",
  },
  {
    service: "Search",
    details: (
      <View gap="none">
        <Text>Product index</Text>
        <Text emphasis="secondary">Leo Martin</Text>
      </View>
    ),
    status: "Healthy",
  },
  {
    service: "Billing",
    details: (
      <View gap="none">
        <Text>Usage invoices</Text>
        <Text emphasis="secondary">Emma Thomas</Text>
      </View>
    ),
    status: "Review",
  },
  {
    service: "Uploads",
    details: (
      <View gap="none">
        <Text>File storage</Text>
        <Text emphasis="secondary">Alex Rivera</Text>
      </View>
    ),
    status: "Healthy",
  },
];

export default function TableVerticalAlignExample() {
  return (
    <View>
      <Text>Top</Text>
      <Table
        aria-label="Top-aligned services"
        verticalAlign="top"
        columns={verticalAlignColumns}
        rows={verticalAlignRows}
        dividers
      />
      <Text>Middle</Text>
      <Table
        aria-label="Middle-aligned services"
        verticalAlign="middle"
        columns={verticalAlignColumns}
        rows={verticalAlignRows}
        dividers
      />
      <Text>Bottom</Text>
      <Table
        aria-label="Bottom-aligned services"
        verticalAlign="bottom"
        columns={verticalAlignColumns}
        rows={verticalAlignRows}
        dividers
      />
    </View>
  );
}
