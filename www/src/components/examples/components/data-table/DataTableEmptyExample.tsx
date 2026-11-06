import { DataTable, View } from "density-ui/react";
import { columns, getRowId } from "./data";

export default function DataTableEmptyExample() {
  return (
    <View padding={false} style={{ height: "16rem" }}>
      <DataTable
        rows={[]}
        columns={columns}
        getRowId={getRowId}
        emptyState={{
          title: "No employees",
          subtitle: "Your employee list is empty.",
        }}
      />
    </View>
  );
}
