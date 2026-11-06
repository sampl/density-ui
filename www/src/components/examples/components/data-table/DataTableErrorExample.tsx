import { DataTable, View } from "density-ui/react";
import { columns, getRowId, rows } from "./data";

export default function DataTableErrorExample() {
  return (
    <View padding={false} style={{ height: "16rem" }}>
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        error={{
          title: "Unable to load employees",
          subtitle: "Please try again in a moment.",
        }}
      />
    </View>
  );
}
