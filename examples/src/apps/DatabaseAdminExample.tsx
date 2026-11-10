import { examplePortraits } from "../examplePortraits";
import {
  Avatar,
  Breadcrumb,
  Button,
  Close,
  FormActions,
  Indicator,
  Input,
  Text,
  ListItem,
  Pagination,
  ScrollArea,
  Tabs,
  Select,
  Table,
  Tree,
  View,
  type TreeItem,
} from "density-ui/react";
import {
  Bug,
  Building2,
  Database,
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
import { ExampleResizeRail } from "./ExampleResizeRail";
import { exampleWorkspaceColumns } from "./exampleWorkspaceColumns";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import "./example-app-root.css";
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
      depth={1}
      layout="grid"
      align="center"
      gap="md"
      padding={false}
      style={styles.queryLine}
    >
      <GripVertical aria-hidden="true" size={14} strokeWidth={1.75} />
      <Text style={styles.queryKeyword}>{label}</Text>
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
];

const initialCustomer = {
  ...customerRows[0],
  created: "May 14, 2026",
  lastActive: "Today, 10:42 AM",
};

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
    label: value,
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
    label: (
      <Text style={styles.contextOption}>
        <Icon aria-hidden="true" size={14} strokeWidth={1.75} />
        {label}
      </Text>
    ),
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
    <header style={styles.topBar}>
      <View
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
  const [customer, setCustomer] = useState(initialCustomer);
  const [draft, setDraft] = useState(initialCustomer);

  function updateDraft(key: keyof typeof initialCustomer, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  return (
    <View
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding={false}
      style={styles.shell}
    >
      <View
        aria-label="Database views"
        padding={true}
        role="navigation"
        size="sm"
        style={styles.globalNavigation}
        orientation="vertical"
        align="center"
        justify="between"
        border="none"
        gap="xl"
      >
        <View orientation="vertical" align="center" gap="none" padding={false}>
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
        padding={false}
        gap="none"
        style={{
          ...styles.workspace,
          gridTemplateColumns: exampleWorkspaceColumns(
            {
              minRem: schemaMinWidthRem,
              defaultRem: 15,
              width: paneSizes.schema,
            },
            mainMinWidthRem,
            {
              minRem: inspectorMinWidthRem,
              defaultRem: 17,
              width: paneSizes.inspector,
            },
          ),
        }}
      >
        <View
          id={schemaId}
          border="none"
          depth={-1}
          padding={false}
          role="complementary"
          style={styles.sidebar}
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
              style={styles.schemaTree}
            />
          </ScrollArea>
          <View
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
            {savedQueries.map(({ title, recent }) => (
              <ListItem
                aria-describedby={recent ? recentActivityId : undefined}
                childrenStart={
                  <Indicator
                    style={
                      recent ? styles.recentQueryDot : styles.quietQueryDot
                    }
                  />
                }
                key={title}
                size="sm"
                title={title}
                type="button"
              />
            ))}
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

        <main
          style={
            resultsHeight === undefined
              ? styles.mainArea
              : {
                  ...styles.mainArea,
                  gridTemplateRows: `minmax(${queryMinRem}rem, 1fr) 1px clamp(${resultsMinRem}rem, ${resultsHeight}px, calc(100% - ${queryMinRem}rem - 1px))`,
                }
          }
        >
          <View
            depth={0}
            border="border"
            padding={true}
            style={styles.queryPanel}
          >
            <View
              layout="grid"
              padding={false}
              gap="none"
              style={styles.queryBuilder}
            >
              <View padding={false}>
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
                          padding={false}
                          style={styles.queryBody}
                        >
                          <QueryRow label="SELECT">
                            <View orientation="horizontal" padding={false}>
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
                              defaultValue="customers"
                              appearance="filled"
                              emphasis="secondary"
                              items={[
                                {
                                  value: "customers",
                                  label: "public.customers",
                                },
                                { value: "orders", label: "public.orders" },
                                { value: "products", label: "public.products" },
                              ]}
                              size="sm"
                            />
                          </QueryRow>
                          <QueryRow label="WHERE">
                            <View
                              align="center"
                              gap="xs"
                              orientation="horizontal"
                              padding={false}
                            >
                              <Select
                                aria-label="Filter column"
                                defaultValue="status"
                                appearance="filled"
                                emphasis="secondary"
                                items={[
                                  { value: "status", label: "status" },
                                  { value: "plan", label: "plan" },
                                  { value: "created", label: "created" },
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
                                defaultValue="active"
                                appearance="filled"
                                emphasis="secondary"
                                items={[
                                  { value: "active", label: "active" },
                                  { value: "paused", label: "paused" },
                                  { value: "trial", label: "trial" },
                                ]}
                                size="sm"
                              />
                            </View>
                          </QueryRow>
                          <View
                            aria-label="AND conditions"
                            gap="none"
                            padding={false}
                            role="group"
                            style={styles.conditionGroup}
                          >
                            {[
                              {
                                field: "plan",
                                operator: "is",
                                value: "Enterprise",
                              },
                              { field: "email", operator: "is set" },
                            ].map(
                              (
                                { field, operator, value },
                                index,
                                conditions,
                              ) => (
                                <View
                                  key={field}
                                  padding={false}
                                  style={styles.conditionItem}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      ...styles.conditionGuide,
                                      bottom:
                                        index === conditions.length - 1
                                          ? "calc(50% - 0.125rem)"
                                          : 0,
                                    }}
                                  />
                                  <span
                                    aria-hidden="true"
                                    style={styles.conditionBranch}
                                  />
                                  <QueryRow label="AND">
                                    <View
                                      align="center"
                                      gap="xs"
                                      orientation="horizontal"
                                      padding={false}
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
                              ),
                            )}
                          </View>
                        </View>
                      ),
                    },
                    { id: "sql", label: "SQL", content: null, disabled: true },
                  ]}
                />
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
            padding={true}
            style={styles.tablePanel}
          >
            <View
              align="center"
              justify="between"
              orientation="horizontal"
              padding={false}
              style={styles.panelTitle}
            >
              <Text as="h2" title>
                Customers
              </Text>
              <Text emphasis="secondary" size="sm">
                {customerRows.length} of {customerTotalLabel} rows
              </Text>
            </View>
            <View
              border="none"
              depth={0}
              gap="none"
              padding={false}
              scroll
              style={styles.tableScrollPanel}
            >
              <Table
                size="sm"
                dividers
                hover={true}
                columns={customerColumns}
                rows={[customer, ...customerRows.slice(1)]}
              />
            </View>
            <View
              aria-label="Results pagination"
              orientation="horizontal"
              role="group"
              padding={false}
              style={styles.pagination}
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

        <aside
          id={inspectorId}
          aria-label="Row details"
          style={styles.recordInspector}
        >
          <View border="none" depth={0} size="sm" style={styles.inspectorPanel}>
            <Close
              className="database-admin-inspector-close"
              appearance="ghost"
              emphasis="primary"
            />
            <Text as="h2" title style={styles.inspectorHeader}>
              Row
            </Text>
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                setCustomer(draft);
              }}
              style={styles.properties}
            >
              <ScrollArea>
                <View gap="sm">
                  {customerFields.map(({ key, label }) =>
                    key === "plan" || key === "status" ? (
                      <Select
                        key={key}
                        label={label}
                        appearance="filled"
                        emphasis="secondary"
                        items={customerSelectOptions[key]}
                        value={draft[key]}
                        onValueChange={(value) => {
                          if (typeof value === "string")
                            updateDraft(key, value);
                        }}
                      />
                    ) : (
                      <Input
                        key={key}
                        label={label}
                        emphasis="secondary"
                        type={key === "email" ? "email" : "text"}
                        value={draft[key]}
                        onChange={(event) =>
                          updateDraft(key, event.target.value)
                        }
                      />
                    ),
                  )}
                </View>
              </ScrollArea>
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
            </form>
          </View>
        </aside>
      </View>
    </View>
  );
}

// Keep native main/aside landmarks and form semantics alongside layout components.
const styles = {
  shell: {
    gridTemplateAreas: '"rail header" "rail workspace"',
    gridTemplateColumns: "3rem minmax(0, 1fr)",
    gridTemplateRows: "auto minmax(0, 1fr)",
    overflow: "hidden",
  },
  topBar: {
    borderBottom: "1px solid var(--dn-color-border)",
    gridArea: "header",
    overflowX: "auto",
  },
  // A Select label appears inside the trigger and the popup's option text.
  contextOption: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.25rem",
  },
  workspace: {
    gridArea: "workspace",
    minHeight: 0,
    overflowX: "auto",
  },
  globalNavigation: {
    borderRight: "1px solid var(--dn-color-border)",
    gridArea: "rail",
    overflow: "auto",
  },
  sidebar: {
    display: "grid",
    gridTemplateRows: "minmax(0, 1fr) auto",
    minHeight: 0,
    minWidth: `${schemaMinWidthRem}rem`,
    overflow: "hidden",
  },
  schemaTree: { padding: "0.5rem" },
  recentQueryDot: { backgroundColor: "#3b82f6" },
  quietQueryDot: {
    backgroundColor: "var(--dn-color-clickable-ghost-disabled-foreground)",
  },
  mainArea: {
    display: "grid",
    background: "var(--dn-color-surface-raised)",
    gridTemplateRows: "minmax(min-content, 1fr) 1px auto",
    minHeight: 0,
    overflowY: "auto",
  },
  queryPanel: {
    minHeight: 0,
    overflowX: "hidden",
    overflowY: "auto",
    paddingBlock: 0,
  },
  queryBuilder: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    height: "100%",
  },
  queryBody: { paddingBlock: "0.5rem" },
  queryLine: {
    border: "1px solid var(--dn-color-border-strong)",
    borderRadius: "0.375rem",
    gridTemplateColumns: "auto 3.25rem minmax(0, 1fr)",
    padding: "0.125rem 0.5rem",
  },
  queryKeyword: { fontFamily: "var(--dn-font-family-mono)" },
  conditionGroup: { paddingInlineStart: "1rem", marginBlockStart: "-0.25rem" },
  conditionItem: {
    paddingBlockStart: "0.25rem",
    paddingInlineStart: "1rem",
    position: "relative",
  },
  conditionGuide: {
    position: "absolute",
    insetBlockStart: 0,
    insetInlineStart: 0,
    borderInlineStart: "1px solid var(--dn-color-border-strong)",
  },
  conditionBranch: {
    position: "absolute",
    insetInlineStart: 0,
    inlineSize: "1rem",
    // Offset the midpoint by half the padding above the row.
    insetBlockStart: "calc(50% + 0.125rem)",
    borderBlockStart: "1px solid var(--dn-color-border-strong)",
  },
  tablePanel: {
    maxHeight: "100%",
    minHeight: 0,
    overflow: "hidden",
  },
  panelTitle: {
    flexShrink: 0,
    borderBottom: "1px solid var(--dn-color-border)",
    padding: "0.25rem 0.25rem 0.5rem",
  },
  // View's `scroll` prop supplies the vertical ScrollArea itself; minHeight: 0
  // lets it shrink inside the results panel when the workspace is short.
  tableScrollPanel: { minHeight: 0, whiteSpace: "nowrap" },
  pagination: { alignSelf: "center", flexShrink: 0, width: "max-content" },
  recordInspector: {
    minHeight: 0,
    minWidth: `${inspectorMinWidthRem}rem`,
    overflow: "hidden",
  },
  inspectorPanel: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    gridTemplateRows: "auto minmax(0, 1fr)",
    height: "100%",
  },
  inspectorHeader: { gridArea: "1 / 1", alignSelf: "center" },
  properties: {
    borderTop: "1px solid var(--dn-color-border)",
    display: "grid",
    gridColumn: "1 / -1",
    gridRow: 2,
    gridTemplateRows: "minmax(0, 1fr) auto",
    minHeight: 0,
    paddingBlockStart: "0.5rem",
    rowGap: "var(--dn-size-current-gap)",
  },
} as const;
