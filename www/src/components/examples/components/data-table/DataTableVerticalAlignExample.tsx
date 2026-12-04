import { DataTable, Text, View, type DataTableColumn } from "density-ui/react";

type Service = {
  id: string;
  name: string;
  description: string;
  owner: string;
  status: string;
};

export const verticalAlignRows: Service[] = [
  {
    id: "gateway",
    name: "Gateway",
    description: "Public API",
    owner: "Maya Chen",
    status: "Healthy",
  },
  {
    id: "search",
    name: "Search",
    description: "Product index",
    owner: "Leo Martin",
    status: "Healthy",
  },
];

export const verticalAlignColumns: DataTableColumn<Service>[] = [
  { id: "name", header: "Service", accessor: (row) => row.name },
  {
    id: "details",
    header: "Details",
    accessor: (row) => row.description,
    cell: (row) => (
      <View gap="none">
        <Text size="sm">{row.description}</Text>
        <Text size="sm" emphasis="secondary">
          {row.owner}
        </Text>
      </View>
    ),
  },
  { id: "status", header: "Status", accessor: (row) => row.status },
];

export const getVerticalAlignRowId = (row: Service) => row.id;

export default function DataTableVerticalAlignExample() {
  return (
    <View>
      <Text>Top</Text>
      <DataTable
        aria-label="Top-aligned services"
        verticalAlign="top"
        size="lg"
        columns={verticalAlignColumns}
        rows={verticalAlignRows}
        getRowId={getVerticalAlignRowId}
        pagination="never"
        scroll={false}
      />
      <Text>Middle</Text>
      <DataTable
        aria-label="Middle-aligned services"
        verticalAlign="middle"
        size="lg"
        columns={verticalAlignColumns}
        rows={verticalAlignRows}
        getRowId={getVerticalAlignRowId}
        pagination="never"
        scroll={false}
      />
      <Text>Bottom</Text>
      <DataTable
        aria-label="Bottom-aligned services"
        verticalAlign="bottom"
        size="lg"
        columns={verticalAlignColumns}
        rows={verticalAlignRows}
        getRowId={getVerticalAlignRowId}
        pagination="never"
        scroll={false}
      />
    </View>
  );
}
