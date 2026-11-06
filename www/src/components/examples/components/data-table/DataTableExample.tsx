import { useState } from "react";
import { DataTable, Text, View } from "density-ui/react";
import { columns, getRowId, rows } from "./data";

export default function DataTableExample() {
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  return (
    <View padding={false}>
      <Text>{selectedRowIds.length} selected</Text>
      <View padding={false} style={{ height: "18rem" }}>
        <DataTable
          rows={rows}
          columns={columns}
          getRowId={getRowId}
          selectedRowIds={selectedRowIds}
          onSelectedRowIdsChange={setSelectedRowIds}
          dividers
          hover
        />
      </View>
    </View>
  );
}
