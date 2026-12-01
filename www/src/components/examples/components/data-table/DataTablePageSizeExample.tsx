import { DataTable, View } from "density-ui/react";
import { columns, getRowId, rows } from "./data";

export default function DataTablePageSizeExample() {
  return (
    <View padding="none" style={{ height: "16rem" }}>
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        pageSize={2}
      />
    </View>
  );
}
