import { examplePortraits } from "../../examplePortraits";
import {
  Accordion,
  Avatar,
  Breadcrumb,
  Button,
  FormActions,
  Indicator,
  Input,
  Text,
  List,
  Pagination,
  ScrollArea,
  Tabs,
  Timeline,
  Select,
  Table,
  Tree,
  View,
  type TreeItem,
  type TimelineItem,
} from "density-ui/react";
import {
  Bug,
  Building2,
  Database,
  Ellipsis,
  FolderTree,
  GripVertical,
  HardDrive,
  KeyRound,
  Network,
  Plug,
  Search,
  Server,
  Settings,
  Table2,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { exampleWorkspaceColumns } from "../exampleWorkspaceColumns";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "../example-app-root.css";
import "./database-admin.css";

function createTableItem(
  id: string,
  label: string,
  properties = ["id", "created_at", "updated_at"],
): TreeItem {
  return {
    id,
    label,
    childrenStart: <Table2 aria-hidden="true" size={14} strokeWidth={1.75} />,
    children: properties.map((property) => ({
      id: `${id}-${property}`,
      label: property,
      childrenStart: (
        <KeyRound aria-hidden="true" size={13} strokeWidth={1.75} />
      ),
    })),
  };
}

const schemaItems: TreeItem[] = [
  {
    id: "public",
    label: "public",
    childrenStart: <Database aria-hidden="true" size={14} strokeWidth={1.75} />,
    children: [
      createTableItem("customers", "customers", [
        "id",
        "name",
        "email",
        "plan",
        "status",
      ]),
      createTableItem("orders", "orders"),
      createTableItem("products", "products"),
      createTableItem("invoices", "invoices"),
      createTableItem("subscriptions", "subscriptions"),
    ],
  },
  {
    id: "analytics",
    label: "analytics",
    childrenStart: <Database aria-hidden="true" size={14} strokeWidth={1.75} />,
    children: [
      createTableItem("daily-sales", "daily_sales"),
      createTableItem("customer-activity", "customer_activity"),
      createTableItem("conversion-funnel", "conversion_funnel"),
    ],
  },
  {
    id: "events",
    label: "events",
    childrenStart: <Database aria-hidden="true" size={14} strokeWidth={1.75} />,
    children: [
      createTableItem("page-views", "page_views"),
      createTableItem("sessions", "sessions"),
      createTableItem("conversions", "conversions"),
    ],
  },
  {
    id: "app",
    label: "app",
    childrenStart: <Database aria-hidden="true" size={14} strokeWidth={1.75} />,
    children: [
      createTableItem("feature-flags", "feature_flags"),
      createTableItem("audit-log", "audit_log"),
    ],
  },
];

const savedQueries = [
  { title: "Active customers", recent: true },
  { title: "Monthly revenue", recent: false },
  { title: "Recent orders", recent: true },
];

const customerTotal = 1248;
const customerTotalLabel = customerTotal.toLocaleString("en-US");

function QueryRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View
      depth={2}
      layout="grid"
      align="center"
      gap="md"
      padding="none"
      className="database-admin-query-line"
    >
      <GripVertical aria-hidden="true" size={14} strokeWidth={1.75} />
      <Text fontFamily="mono">{label}</Text>
      {children}
    </View>
  );
}

const customerColumns = [
  { key: "id", header: "Customer ID" },
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  { key: "plan", header: "Plan" },
  { key: "status", header: "Status" },
];

const customerRows = [
  {
    id: "CUS-1042",
    name: "Maya Chen",
    email: "maya@northstar.co",
    plan: "Enterprise",
    status: "Active",
  },
  {
    id: "CUS-1041",
    name: "Jordan Bell",
    email: "jordan@acme.io",
    plan: "Growth",
    status: "Active",
  },
  {
    id: "CUS-1040",
    name: "Amara Singh",
    email: "amara@orbit.dev",
    plan: "Starter",
    status: "Trial",
  },
  {
    id: "CUS-1039",
    name: "Theo Martin",
    email: "theo@yellowbox.com",
    plan: "Enterprise",
    status: "Active",
  },
  {
    id: "CUS-1038",
    name: "Sofia Alvarez",
    email: "sofia@dune.studio",
    plan: "Growth",
    status: "Paused",
  },
  {
    id: "CUS-1037",
    name: "Elias Brooks",
    email: "elias@marigold.io",
    plan: "Starter",
    status: "Active",
  },
  {
    id: "CUS-1036",
    name: "Priya Nair",
    email: "priya@atlas.work",
    plan: "Growth",
    status: "Active",
  },
  {
    id: "CUS-1035",
    name: "Noah Williams",
    email: "noah@brightline.co",
    plan: "Enterprise",
    status: "Active",
  },
  {
    id: "CUS-1034",
    name: "Lina Okafor",
    email: "lina@kindred.studio",
    plan: "Starter",
    status: "Trial",
  },
  {
    id: "CUS-1033",
    name: "Mateo Rivera",
    email: "mateo@harbor.dev",
    plan: "Growth",
    status: "Paused",
  },
  {
    id: "CUS-1032",
    name: "Avery Taylor",
    email: "avery@cedar.io",
    plan: "Enterprise",
    status: "Active",
  },
  {
    id: "CUS-1031",
    name: "Lucas Reed",
    email: "lucas@starlight.co",
    plan: "Growth",
    status: "Active",
  },
  {
    id: "CUS-1030",
    name: "Nora Kim",
    email: "nora@meadow.dev",
    plan: "Starter",
    status: "Trial",
  },
  {
    id: "CUS-1029",
    name: "Owen Patel",
    email: "owen@summit.io",
    plan: "Enterprise",
    status: "Active",
  },
  {
    id: "CUS-1028",
    name: "Zoe Harris",
    email: "zoe@cobalt.studio",
    plan: "Growth",
    status: "Active",
  },
  {
    id: "CUS-1027",
    name: "Leo Thompson",
    email: "leo@spruce.co",
    plan: "Starter",
    status: "Paused",
  },
  {
    id: "CUS-1026",
    name: "Isabel Garcia",
    email: "isabel@solstice.dev",
    plan: "Enterprise",
    status: "Active",
  },
  {
    id: "CUS-1025",
    name: "Felix Morgan",
    email: "felix@maple.io",
    plan: "Growth",
    status: "Trial",
  },
  {
    id: "CUS-1024",
    name: "Ruby Wilson",
    email: "ruby@horizon.co",
    plan: "Starter",
    status: "Active",
  },
  {
    id: "CUS-1023",
    name: "Adrian Lewis",
    email: "adrian@willow.studio",
    plan: "Growth",
    status: "Active",
  },
];

const initialCustomer = {
  ...customerRows[0],
  created: "May 14, 2026",
  lastActive: "Today, 10:42 AM",
};

const rowHistory = [
  {
    id: "opened",
    title: "Row opened",
    subtitle: `${initialCustomer.id} · northstar_prod`,
    meta: initialCustomer.lastActive,
  },
  {
    id: "status",
    title: "Status updated",
    subtitle: `Status set to ${initialCustomer.status}`,
    meta: "Nov 19, 2026",
  },
  {
    id: "plan",
    title: "Plan updated",
    subtitle: `Plan set to ${initialCustomer.plan}`,
    meta: "Sep 22, 2026",
  },
  {
    id: "email",
    title: "Email updated",
    subtitle: initialCustomer.email,
    meta: "Jun 3, 2026",
  },
  {
    id: "created",
    title: "Row created",
    subtitle: `public.customers · ${initialCustomer.id}`,
    meta: initialCustomer.created,
  },
] satisfies TimelineItem[];

const customerFields = [
  { key: "id", label: "Customer ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "plan", label: "Plan" },
  { key: "status", label: "Status" },
  { key: "created", label: "Created" },
  { key: "lastActive", label: "Last active" },
] as const;

function customerOptions(key: "plan" | "status") {
  return [...new Set(customerRows.map((row) => row[key]))].map((value) => ({
    title: value,
    value,
  }));
}

const customerSelectOptions = {
  plan: customerOptions("plan"),
  status: customerOptions("status"),
};

const databaseViews = [
  { label: "Database", icon: Database },
  { label: "Schemas", icon: FolderTree, selected: true },
  { label: "Search", icon: Search },
  { label: "Console", icon: Terminal },
  { label: "Debug panel", icon: Bug },
  { label: "File storage", icon: HardDrive },
  { label: "Connections", icon: Plug },
  { label: "Network", icon: Network },
];

function contextOptions(labels: string[], Icon: LucideIcon) {
  return labels.map((label) => ({
    value: label,
    title: label,
    childrenStart: <Icon aria-hidden="true" size={14} strokeWidth={1.75} />,
  }));
}

function DatabaseContextBar() {
  const contextId = useId();
  const context = [
    {
      name: "Workspace",
      value: "Northstar",
      items: contextOptions(["Northstar", "Northstar Labs"], Building2),
    },
    {
      name: "Database",
      value: "northstar_prod",
      items: contextOptions(["northstar_prod", "northstar_staging"], Database),
    },
    {
      name: "Environment",
      value: "Production",
      items: contextOptions(["Production", "Staging"], Server),
    },
  ];

  return (
    // eslint-disable-next-line examples/no-layout-html-elements -- The breadcrumb bar is the example's native banner.
    <header className="database-admin-top-bar">
      <View
        padding="md"
        orientation="horizontal"
        align="center"
        justify="between"
        border="none"
        gap="xl"
        size="sm"
      >
        <Breadcrumb
          aria-label="Database context"
          items={context.map(({ name, value, items }) => {
            const labelId = `${contextId}-${name.toLowerCase()}`;
            return {
              label: name,
              content: (
                <>
                  <Text hidden id={labelId}>
                    {name}
                  </Text>
                  <Select
                    aria-labelledby={labelId}
                    appearance="ghost"
                    emphasis="secondary"
                    items={items}
                    showChevron={false}
                    size="sm"
                    value={value}
                  />
                </>
              ),
            };
          })}
        />
        <Avatar
          role="img"
          aria-label="Sam Pierce Lolla"
          alt="Sam Pierce Lolla"
          fallback="SPL"
          src={examplePortraits[3].src}
        />
      </View>
    </header>
  );
}

const queryMinRem = 7;
const resultsMinRem = 7;
const resultsBoundary = "query-results";
const schemaMinWidthRem = 12;
const mainMinWidthRem = 26;
const inspectorMinWidthRem = 14;

export default function DatabaseAdminExample() {
  const recentActivityId = useId();
  const resultsId = useId();
  const schemaId = useId();
  const inspectorId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes(
    "database-administration",
  );
  const resultsHeight = paneSizes[resultsBoundary];
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "public",
    "customers",
    "analytics",
    "events",
    "app",
  ]);
  const [selectedId, setSelectedId] = useState<string | undefined>("customers");
  const [sourceTable, setSourceTable] = useState("customers");
  const [filterColumn, setFilterColumn] = useState("status");
  const [filterValue, setFilterValue] = useState("active");
  const [customer, setCustomer] = useState(initialCustomer);
  const [draft, setDraft] = useState(initialCustomer);
  const [openInspectorPanels, setOpenInspectorPanels] = useState([
    "properties",
    "history",
  ]);

  function updateDraft(key: keyof typeof initialCustomer, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  function renderCustomerField({
    key,
    label,
  }: (typeof customerFields)[number]) {
    return key === "plan" || key === "status" ? (
      <Select
        key={key}
        label={label}
        fieldOrientation="vertical"
        appearance="filled"
        emphasis="secondary"
        items={customerSelectOptions[key]}
        value={draft[key]}
        onValueChange={(value) => {
          if (typeof value === "string") updateDraft(key, value);
        }}
      />
    ) : (
      <Input
        key={key}
        label={label}
        fieldOrientation="vertical"
        emphasis="secondary"
        type={key === "email" ? "email" : "text"}
        value={draft[key]}
        onChange={(event) => updateDraft(key, event.target.value)}
      />
    );
  }

  // Keep native main/aside landmarks and form semantics alongside layout components.
  return (
    <View
      rows={["auto", "fill"]}
      overflow="hidden"
      className="example-app-root database-admin-shell"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding="none"
    >
      <View
        aria-label="Database views"
        padding="md"
        role="navigation"
        size="sm"
        overflow="auto"
        className="database-admin-global-navigation"
        orientation="vertical"
        align="center"
        justify="between"
        border="inline-end"
        gap="xl"
      >
        <View orientation="vertical" align="center" gap="none" padding="none">
          {databaseViews.map(({ label, icon: Icon, selected }) => (
            <Button
              aria-label={label}
              appearance="ghost"
              emphasis="primary"
              key={label}
              selected={selected}
              size="xl"
              square
              type="button"
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
            </Button>
          ))}
        </View>
        <Button
          aria-label="Settings"
          appearance="ghost"
          emphasis="primary"
          size="xl"
          square
          type="button"
        >
          <Settings aria-hidden="true" size={18} strokeWidth={1.75} />
        </Button>
      </View>
      <DatabaseContextBar />
      <View
        layout="grid"
        padding="none"
        gap="none"
        overflowX="auto"
        className="database-admin-workspace"
        // eslint-disable-next-line examples/no-raw-styles -- Apply saved schema and inspector widths to the constrained workspace grid.
        style={{
          gridTemplateColumns: exampleWorkspaceColumns(
            {
              minRem: schemaMinWidthRem,
              defaultRem: 15,
              width: paneSizes.schema,
            },
            mainMinWidthRem,
            {
              minRem: inspectorMinWidthRem,
              defaultRem: 24,
              width: paneSizes.inspector,
            },
          ),
        }}
      >
        <View
          layout="grid"
          id={schemaId}
          border="none"
          depth={-1}
          padding="none"
          role="complementary"
          rows={["fill", "auto"]}
          overflow="hidden"
          className="database-admin-sidebar"
        >
          <ScrollArea>
            <Tree
              aria-label="Database schema"
              expandedIds={expandedIds}
              items={schemaItems}
              onExpandedIdsChange={setExpandedIds}
              onSelectedIdChange={setSelectedId}
              selectedId={selectedId}
              showChildHairline
              size="sm"
              className="database-admin-schema-tree"
            />
          </ScrollArea>
          <View
            padding="md"
            depth={0}
            aria-label="Saved queries"
            border="border"
            gap="xs"
            role="group"
          >
            <Text as="h2" title>
              Saved queries
            </Text>
            <span hidden id={recentActivityId}>
              Recent activity
            </span>
            <List
              size="sm"
              gap="xs"
              items={savedQueries.map(({ title, recent }) => ({
                id: title,
                kind: "action",
                title: title,
                "aria-describedby": recent ? recentActivityId : undefined,
                childrenStart: (
                  <Indicator
                    className={
                      recent
                        ? "database-admin-recent-query-dot"
                        : "database-admin-quiet-query-dot"
                    }
                  />
                ),
              }))}
            />
          </View>
        </View>
        <ExampleResizeRail
          label="Resize database schema"
          controls={schemaId}
          orientation="vertical"
          controlledSide="before"
          minRem={schemaMinWidthRem}
          otherMinRem={mainMinWidthRem}
          onResize={(width) => setPaneSize("schema", width)}
        />

        {/* eslint-disable-next-line examples/no-layout-html-elements -- The query and customer results share the native main landmark. */}
        <main
          className="database-admin-main-area"
          // eslint-disable-next-line examples/no-raw-styles -- Apply the saved results height to the grid's bottom row.
          style={
            resultsHeight === undefined
              ? undefined
              : {
                  gridTemplateRows: `minmax(${queryMinRem}rem, 1fr) 1px clamp(${resultsMinRem}rem, ${resultsHeight}px, calc(100% - ${queryMinRem}rem - 1px))`,
                }
          }
        >
          <View
            depth={0}
            border="border"
            padding="md"
            overflowX="hidden"
            overflowY="auto"
            className="database-admin-query-panel"
          >
            <View padding="none" className="database-admin-query-mode">
              <Tabs
                aria-label="Query mode"
                value="build-query"
                size="sm"
                items={[
                  {
                    id: "build-query",
                    label: "Query builder",
                    content: (
                      <View
                        layout="grid"
                        gap="xs"
                        padding="none"
                        className="database-admin-query-body"
                      >
                        <QueryRow label="SELECT">
                          <View orientation="horizontal" padding="none">
                            <Button
                              emphasis="secondary"
                              size="sm"
                              type="button"
                            >
                              id, name, email, plan, status
                            </Button>
                          </View>
                        </QueryRow>
                        <QueryRow label="FROM">
                          <Select
                            aria-label="Source table"
                            value={sourceTable}
                            onValueChange={(value) => {
                              if (typeof value === "string")
                                setSourceTable(value);
                            }}
                            appearance="filled"
                            emphasis="secondary"
                            items={[
                              {
                                value: "customers",
                                title: "public.customers",
                              },
                              { value: "orders", title: "public.orders" },
                              { value: "products", title: "public.products" },
                            ]}
                            size="sm"
                          />
                        </QueryRow>
                        <View gap="none">
                          <QueryRow label="WHERE">
                            <View
                              align="center"
                              gap="xs"
                              orientation="horizontal"
                              padding="none"
                            >
                              <Select
                                aria-label="Filter column"
                                value={filterColumn}
                                onValueChange={(value) => {
                                  if (typeof value === "string")
                                    setFilterColumn(value);
                                }}
                                appearance="filled"
                                emphasis="secondary"
                                items={[
                                  { value: "status", title: "status" },
                                  { value: "plan", title: "plan" },
                                  { value: "created", title: "created" },
                                ]}
                                size="sm"
                              />
                              <Button
                                appearance="ghost"
                                emphasis="primary"
                                size="sm"
                                type="button"
                              >
                                is
                              </Button>
                              <Select
                                aria-label="Filter value"
                                value={filterValue}
                                onValueChange={(value) => {
                                  if (typeof value === "string")
                                    setFilterValue(value);
                                }}
                                appearance="filled"
                                emphasis="secondary"
                                items={[
                                  { value: "active", title: "active" },
                                  { value: "paused", title: "paused" },
                                  { value: "trial", title: "trial" },
                                ]}
                                size="sm"
                              />
                            </View>
                          </QueryRow>
                          <View
                            aria-label="AND conditions"
                            gap="none"
                            padding="none"
                            role="group"
                            className="database-admin-condition-group"
                          >
                            {[
                              {
                                field: "plan",
                                operator: "is",
                                value: "Enterprise",
                              },
                              { field: "email", operator: "is set" },
                            ].map(({ field, operator, value }) => (
                              <View
                                key={field}
                                padding="none"
                                className="database-admin-condition-item"
                              >
                                <span
                                  aria-hidden="true"
                                  className="database-admin-condition-guide"
                                />
                                <span
                                  aria-hidden="true"
                                  className="database-admin-condition-branch"
                                />
                                <QueryRow label="AND">
                                  <View
                                    align="center"
                                    gap="xs"
                                    orientation="horizontal"
                                    padding="none"
                                  >
                                    <Button
                                      emphasis="secondary"
                                      size="sm"
                                      type="button"
                                    >
                                      {field}
                                    </Button>
                                    <Button
                                      appearance={
                                        operator === "is set"
                                          ? "filled"
                                          : "ghost"
                                      }
                                      emphasis={
                                        operator === "is set"
                                          ? "secondary"
                                          : "primary"
                                      }
                                      size="sm"
                                      type="button"
                                    >
                                      {operator}
                                    </Button>
                                    {value && (
                                      <Button
                                        emphasis="secondary"
                                        size="sm"
                                        type="button"
                                      >
                                        {value}
                                      </Button>
                                    )}
                                  </View>
                                </QueryRow>
                              </View>
                            ))}
                          </View>
                        </View>
                      </View>
                    ),
                  },
                  { id: "sql", label: "SQL", content: null, disabled: true },
                ]}
              />
              <View
                className="database-admin-query-actions"
                orientation="horizontal"
                align="center"
                gap="sm"
                padding="none"
                size="sm"
                width="auto"
                role="group"
                aria-label="Query actions"
              >
                <Button
                  appearance="ghost"
                  emphasis="tertiary"
                  size="sm"
                  type="button"
                  aria-label="More query actions"
                  square
                >
                  <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
              </View>
            </View>
          </View>

          <ExampleResizeRail
            label="Resize query results"
            controls={resultsId}
            orientation="horizontal"
            controlledSide="after"
            minRem={resultsMinRem}
            otherMinRem={queryMinRem}
            onResize={(size) => setPaneSize(resultsBoundary, size)}
          />

          <View
            id={resultsId}
            depth={0}
            border="border"
            padding="md"
            overflow="hidden"
            className="database-admin-table-panel"
            align="center"
          >
            <View
              align="center"
              justify="between"
              orientation="horizontal"
              padding="none"
              border="block-end"
              flex="fixed"
              className="database-admin-panel-title"
            >
              <Text as="h2" title>
                Customers
              </Text>
              <Text emphasis="secondary" size="sm">
                {customerRows.length} of {customerTotalLabel} rows
              </Text>
            </View>
            <Table
              size="sm"
              dividers
              hover={true}
              columns={customerColumns}
              rows={[customer, ...customerRows.slice(1)]}
              className="database-admin-customer-table"
            />
            <View
              aria-label="Results pagination"
              orientation="horizontal"
              role="group"
              padding="none"
              flex="fixed"
              width="auto"
            >
              <Pagination
                page={1}
                totalPages={Math.ceil(customerTotal / customerRows.length)}
                onPageChange={() => {}}
                paginationStyle="numberList"
                arrowStyle="prevNextFirstLast"
                size="sm"
              />
            </View>
          </View>
        </main>

        <ExampleResizeRail
          label="Resize row details"
          controls={inspectorId}
          orientation="vertical"
          controlledSide="after"
          minRem={inspectorMinWidthRem}
          otherMinRem={mainMinWidthRem}
          onResize={(width) => setPaneSize("inspector", width)}
        />

        {/* eslint-disable-next-line examples/no-layout-html-elements -- The row editor is a native complementary landmark. */}
        <aside
          id={inspectorId}
          aria-label="Row details"
          className="database-admin-record-inspector"
        >
          <View
            padding="none"
            border="none"
            depth={0}
            size="sm"
            height="full"
            gap="none"
          >
            <Accordion
              value={openInspectorPanels}
              multiple
              onValueChange={setOpenInspectorPanels}
              fill
              size="sm"
              panelDepth={0}
              items={[
                {
                  id: "properties",
                  label: "Properties",
                  chevronPosition: "start",
                  scroll: true,
                  headerActions: (
                    <Button
                      appearance="ghost"
                      emphasis="secondary"
                      size="sm"
                      type="button"
                    >
                      Export
                    </Button>
                  ),
                  content: (
                    <form
                      noValidate
                      onSubmit={(event) => {
                        event.preventDefault();
                        setCustomer(draft);
                      }}
                    >
                      <View padding="none" gap="md">
                        <View layout="grid" columns={2} padding="none" gap="sm">
                          {customerFields.map(renderCustomerField)}
                        </View>
                        <FormActions>
                          <Button
                            emphasis="secondary"
                            onClick={() => setDraft(customer)}
                            size="md"
                            type="button"
                          >
                            Cancel
                          </Button>
                          <Button emphasis="primary" size="md" type="submit">
                            Save
                          </Button>
                        </FormActions>
                      </View>
                    </form>
                  ),
                },
                {
                  id: "history",
                  label: "History",
                  chevronPosition: "start",
                  scroll: true,
                  content: (
                    <Timeline
                      aria-label="Row history"
                      items={rowHistory}
                      size="sm"
                      showHairline
                    />
                  ),
                },
                {
                  id: "permissions",
                  label: "Permissions",
                  chevronPosition: "start",
                  content: <View padding="none" />,
                },
              ]}
            />
          </View>
        </aside>
      </View>
    </View>
  );
}
