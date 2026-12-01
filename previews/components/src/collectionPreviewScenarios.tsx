import { useState } from "react";
import {
  DataTable,
  Navigation,
  Pagination,
  Table,
  Tabs,
  Text,
  Tree,
  View,
  type DataTableProps,
  type NavigationProps,
  type TableProps,
  type TableRow,
  type TabsItem,
  type TreeProps,
} from "density-ui/react";
import getComponentDefaultProps from "./componentDefaultProps";
import type { ComponentPreviewVariantRow } from "./componentPreviewVariants";

type Employee = { id: string; name: string; status: string };

function DataTableInteraction() {
  const defaults = getComponentDefaultProps("data-table") as Pick<
    DataTableProps<Employee>,
    "rows" | "columns" | "getRowId" | "style"
  >;
  const [selectedRowIds, setSelectedRowIds] = useState(["ada"]);
  const [activeEmployee, setActiveEmployee] = useState(defaults.rows[0]);
  const [hoveredEmployee, setHoveredEmployee] = useState<Employee>();

  return (
    <View padding={false} gap="sm">
      <Text size="sm">
        Viewing {activeEmployee.name}. {selectedRowIds.length} selected.
      </Text>
      <Text size="sm">
        {hoveredEmployee
          ? `Hovering ${hoveredEmployee.name}.`
          : "Hover a row to see its name."}
      </Text>
      <DataTable
        {...defaults}
        getRowColor={(row) =>
          row.status === "Pending" ? "warning" : undefined
        }
        isRowActive={(row) => row.id === activeEmployee.id}
        onRowClick={setActiveEmployee}
        onRowHover={setHoveredEmployee}
        onSelectedRowIdsChange={setSelectedRowIds}
        selectedRowIds={selectedRowIds}
      />
    </View>
  );
}

type ProjectRow = { id: string; name: string; children?: ProjectRow[] };

const projectRows: ProjectRow[] = [
  {
    id: "projects",
    name: "Projects",
    children: [
      { id: "design", name: "Design specification" },
      { id: "prototype", name: "Interactive prototype" },
    ],
  },
  { id: "roadmap", name: "Roadmap" },
];

function NestedDataTable() {
  const [expandedRowIds, setExpandedRowIds] = useState<string[]>([]);

  return (
    <DataTable
      aria-label="Project files"
      rows={projectRows}
      columns={[
        { id: "id", header: "ID", accessor: (row) => row.id },
        { id: "name", header: "Name", accessor: (row) => row.name },
      ]}
      getRowId={(row) => row.id}
      getSubRows={(row) => row.children}
      expandedRowIds={expandedRowIds}
      onExpandedRowIdsChange={setExpandedRowIds}
      expansionColumnId="name"
      pagination="never"
      scroll={false}
    />
  );
}

function NavigationInteraction() {
  const { items } = getComponentDefaultProps("navigation") as Pick<
    NavigationProps,
    "items"
  >;
  const [activeId, setActiveId] = useState(items[0].id);

  return (
    <Navigation
      aria-label="Workspace sections"
      items={items}
      activeId={activeId}
      onActiveIdChange={setActiveId}
    />
  );
}

function PaginationInteraction() {
  const [page, setPage] = useState(2);

  return <Pagination page={page} totalPages={5} onPageChange={setPage} />;
}

function getProjectName({ name }: TableRow): string {
  return String(
    name && typeof name === "object" && "content" in name ? name.content : name,
  );
}

function TableRowDetails() {
  const defaults = getComponentDefaultProps("table") as Pick<
    TableProps,
    "rows" | "columns"
  >;
  const [activeRow, setActiveRow] = useState(defaults.rows[2]);
  const [hoveredRow, setHoveredRow] = useState<TableRow>();

  return (
    <View padding={false} gap="sm">
      <Text size="sm">Viewing {getProjectName(activeRow)}.</Text>
      <Text size="sm">
        {hoveredRow
          ? `Hovering ${getProjectName(hoveredRow)}.`
          : "Hover a row to see its name."}
      </Text>
      <Table
        {...defaults}
        aria-label="Project status"
        getRowColor={(row) => (row.status === "Draft" ? "warning" : undefined)}
        isRowActive={(row) => getProjectName(row) === getProjectName(activeRow)}
        onRowClick={setActiveRow}
        onRowHover={setHoveredRow}
      />
    </View>
  );
}

const documentTabs: TabsItem[] = [
  { id: "notes", label: "Notes", content: "Project notes" },
  {
    id: "spec",
    label: "Specification",
    content: "Design specification",
    dismissable: true,
  },
];

function DismissableTabs() {
  const [items, setItems] = useState(documentTabs);
  const [value, setValue] = useState(items[0].id);

  function dismiss(id: string) {
    setItems((openItems) => openItems.filter((item) => item.id !== id));
    if (value === id) setValue(items[0].id);
  }

  return (
    <Tabs
      items={items}
      value={value}
      onValueChange={setValue}
      onItemDismiss={dismiss}
      equalWidth={{ maxWidth: "10rem" }}
      style={{ width: "min(20rem, 100%)" }}
    />
  );
}

function TreeInteraction() {
  const { items } = getComponentDefaultProps("tree") as Pick<
    TreeProps,
    "items"
  >;
  const [selectedId, setSelectedId] = useState<string>();
  const [expandedIds, setExpandedIds] = useState(["src"]);

  return (
    <Tree
      aria-label="Project files"
      items={items}
      activeId="index"
      selectedId={selectedId}
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      onSelectedIdChange={setSelectedId}
      rowStyle={{ minHeight: "2rem" }}
    />
  );
}

export function getCollectionPreviewScenarios(
  id: string,
): ComponentPreviewVariantRow[] {
  switch (id) {
    case "data-table":
      return [
        {
          label: "Row activation and selection",
          demonstrates: [
            "getRowColor",
            "getRowId",
            "isRowActive",
            "onRowClick",
            "onRowHover",
            "onSelectedRowIdsChange",
          ],
          values: [],
          content: <DataTableInteraction />,
        },
        {
          label: "Nested rows",
          demonstrates: [
            "getSubRows",
            "expandedRowIds",
            "onExpandedRowIdsChange",
            "expansionColumnId",
          ],
          values: [],
          content: <NestedDataTable />,
        },
        {
          label: "Loading announcement",
          values: [
            {
              label: "Custom status",
              props: { loading: true, loadingLabel: "Loading employees" },
            },
          ],
        },
      ];
    case "navigation":
      return [
        {
          label: "Change active section",
          demonstrates: ["onActiveIdChange"],
          values: [],
          content: <NavigationInteraction />,
        },
      ];
    case "pagination":
      return [
        {
          label: "Change page",
          demonstrates: ["onPageChange"],
          values: [],
          content: <PaginationInteraction />,
        },
      ];
    case "table":
      return [
        {
          label: "Row details",
          demonstrates: [
            "getRowColor",
            "isRowActive",
            "onRowClick",
            "onRowHover",
          ],
          values: [],
          content: <TableRowDetails />,
        },
      ];
    case "tabs":
      return [
        {
          label: "Switch and close tabs",
          demonstrates: ["equalWidth", "onItemDismiss", "onValueChange"],
          values: [],
          content: <DismissableTabs />,
        },
      ];
    case "tree":
      return [
        {
          label: "Expand and select files",
          demonstrates: [
            "activeId",
            "onExpandedIdsChange",
            "onSelectedIdChange",
            "rowStyle",
            "selectedId",
          ],
          values: [],
          content: <TreeInteraction />,
        },
      ];
    default:
      return [];
  }
}
