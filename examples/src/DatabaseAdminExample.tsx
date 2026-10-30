import {
  Button,
  ButtonGroup,
  Label,
  ListItem,
  Panel,
  ResizeRail,
  Tabs,
  Select,
  Table,
  Toolbar,
  Tree,
  View,
  type TreeItem,
} from "density-ui/react";
import {
  ChevronLeft,
  ChevronRight,
  Columns3,
  Database,
  FolderTree,
  Home,
  KeyRound,
  Search,
  Settings,
  Table2,
  X,
} from "lucide-react";
import { useState } from "react";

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

const savedQueries = ["Active customers", "Monthly revenue", "Recent orders"];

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

export default function DatabaseAdminExample() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "public",
    "customers",
    "analytics",
    "events",
    "app",
  ]);
  const [selectedId, setSelectedId] = useState<string | undefined>("customers");

  return (
    <Panel
      border="border"
      gap="none"
      padding={false}
      data-dn-layout="grid"
      style={styles.shell}
    >
      <div
        data-dn-layout="grid"
        data-dn-padding="false"
        data-dn-gap="none"
        style={styles.workspace}
      >
        <Toolbar
          aria-label="Database views"
          orientation="vertical"
          padding={true}
          role="navigation"
          size="sm"
          style={styles.globalNavigation}
          childrenStart={
            <>
              <Button
                aria-label="Database"
                emphasis="ghost-primary"
                size="xl"
                square
                type="button"
              >
                <Database aria-hidden="true" size={18} strokeWidth={1.75} />
              </Button>
              <Button
                aria-label="Schemas"
                emphasis="ghost-primary"
                selected
                size="xl"
                square
                type="button"
              >
                <FolderTree aria-hidden="true" size={18} strokeWidth={1.75} />
              </Button>
              <Button
                aria-label="Search"
                emphasis="ghost-primary"
                size="xl"
                square
                type="button"
              >
                <Search aria-hidden="true" size={18} strokeWidth={1.75} />
              </Button>
            </>
          }
          childrenEnd={
            <div
              data-dn-layout="grid"
              data-dn-gap="md"
              data-dn-padding="false"
              style={styles.globalNavFooter}
            >
              <Button
                aria-label="Settings"
                emphasis="ghost-primary"
                size="xl"
                square
                type="button"
              >
                <Settings aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
            </div>
          }
        />

        <Panel
          depth="3"
          padding={false}
          role="complementary"
          data-dn-layout="grid"
          style={styles.sidebar}
        >
          <div style={styles.sidebarHeader}>
            <Button
              emphasis="ghost-primary"
              size="sm"
              style={styles.databaseButton}
              type="button"
            >
              <Home aria-hidden="true" size={14} strokeWidth={1.75} />
              northstar_prod
            </Button>
          </div>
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
          <Panel border="border" padding={true} style={styles.savedQueries}>
            <strong style={styles.savedQueriesTitle}>Saved queries</strong>
            {savedQueries.map((query) => (
              <ListItem as="div" key={query} size="sm" title={query} />
            ))}
          </Panel>
        </Panel>
        <ResizeRail orientation="vertical" />

        <main
          data-dn-layout="grid"
          data-dn-padding="false"
          data-dn-gap="none"
          style={styles.mainArea}
        >
          <Panel border="border" padding={false} style={styles.queryPanel}>
            <div
              data-dn-layout="grid"
              data-dn-padding="false"
              data-dn-gap="none"
              style={styles.queryBuilder}
            >
              <View
                align="center"
                justify="between"
                orientation="horizontal"
                padding={false}
                style={styles.queryTabBar}
              >
                <Tabs
                  aria-label="Query mode"
                  value="build-query"
                  size="sm"
                  items={[
                    {
                      id: "build-query",
                      label: "Build Query",
                      content: (
                        <div
                          data-dn-layout="grid"
                          data-dn-gap="xl"
                          data-dn-padding="false"
                          style={styles.queryBody}
                        >
                          <div
                            data-dn-layout="grid"
                            data-dn-align="center"
                            data-dn-padding="false"
                            style={styles.queryLine}
                          >
                            <Label title>Select</Label>
                            <Button
                              emphasis="secondary"
                              size="sm"
                              type="button"
                            >
                              id, name, email, plan, status
                            </Button>
                          </div>
                          <div
                            data-dn-layout="grid"
                            data-dn-align="center"
                            data-dn-padding="false"
                            style={styles.queryLine}
                          >
                            <Label title>From</Label>
                            <Select
                              aria-label="Source table"
                              defaultValue="customers"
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
                          </div>
                          <div
                            data-dn-layout="grid"
                            data-dn-align="center"
                            data-dn-padding="false"
                            style={styles.queryLine}
                          >
                            <Label title>Where</Label>
                            <View
                              align="center"
                              gap="xs"
                              orientation="horizontal"
                              padding={false}
                            >
                              <Select
                                aria-label="Filter column"
                                defaultValue="status"
                                items={[
                                  { value: "status", label: "status" },
                                  { value: "plan", label: "plan" },
                                  { value: "created", label: "created" },
                                ]}
                                size="sm"
                              />
                              <Button
                                emphasis="ghost-primary"
                                size="sm"
                                type="button"
                              >
                                is
                              </Button>
                              <Select
                                aria-label="Filter value"
                                defaultValue="active"
                                items={[
                                  { value: "active", label: "active" },
                                  { value: "paused", label: "paused" },
                                  { value: "trial", label: "trial" },
                                ]}
                                size="sm"
                              />
                            </View>
                          </div>
                        </div>
                      ),
                    },
                    { id: "sql", label: "SQL", content: null, disabled: true },
                  ]}
                />
                <Button
                  aria-label="Toggle columns"
                  emphasis="ghost-primary"
                  size="sm"
                  square
                  type="button"
                >
                  <Columns3 aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
              </View>
            </div>
          </Panel>

          <ResizeRail orientation="horizontal" />

          <Panel
            border="border"
            padding={true}
            data-dn-layout="grid"
            style={styles.tablePanel}
          >
            <View
              align="center"
              justify="between"
              orientation="horizontal"
              padding={false}
              style={styles.panelTitle}
            >
              <div>
                <strong>customers</strong>
              </div>
              <View
                align="center"
                gap="sm"
                orientation="horizontal"
                padding={false}
              >
                <Label emphasis="secondary" size="sm">
                  5 of 1,248 rows
                </Label>
                <ButtonGroup aria-label="Results pagination" size="sm">
                  <Button
                    aria-label="Previous rows"
                    emphasis="ghost-primary"
                    square
                    type="button"
                  >
                    <ChevronLeft
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                    />
                  </Button>
                  <Button
                    aria-label="Next rows"
                    emphasis="ghost-primary"
                    square
                    type="button"
                  >
                    <ChevronRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                    />
                  </Button>
                </ButtonGroup>
              </View>
            </View>
            <Panel
              gap="none"
              padding={false}
              scroll
              style={styles.tableScrollPanel}
            >
              <Table
                size="sm"
                dividers
                columns={customerColumns}
                rows={customerRows}
              />
            </Panel>
          </Panel>
        </main>

        <ResizeRail orientation="vertical" />

        <aside
          data-dn-layout="grid"
          data-dn-padding="false"
          data-dn-gap="none"
          style={styles.recordInspector}
        >
          <div
            data-dn-layout="flex"
            data-dn-align="center"
            data-dn-justify="between"
            data-dn-padding="false"
            data-dn-gap="none"
            style={styles.inspectorHeader}
          >
            <strong>Maya Chen</strong>
            <Button
              aria-label="Close record inspector"
              emphasis="ghost-primary"
              size="sm"
              square
              style={styles.closeButton}
              type="button"
            >
              <X aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
          </div>
          <div style={styles.properties}>
            <table
              data-dn-emphasis="secondary"

              data-dn-size="sm"
              style={styles.table}
            >
              <tbody>
                {[
                  ["Customer ID", "CUS-1042"],
                  ["Email", "maya@northstar.co"],
                  ["Plan", "Enterprise"],
                  ["Status", "Active"],
                  ["Created", "May 14, 2026"],
                  ["Last active", "Today, 10:42 AM"],
                ].map(([property, value]) => (
                  <tr key={property}>
                    <th scope="row">{property}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </aside>
      </div>
    </Panel>
  );
}

const styles = {
  shell: {
    aspectRatio: "16 / 9",
    boxSizing: "border-box",
    gridTemplateRows: "minmax(0, 1fr)",
    overflow: "hidden",
    width: "100%",
  },
  workspace: {
    gridTemplateColumns: "3rem 15rem auto minmax(26rem, 1fr) auto 17rem",
    minHeight: 0,
    overflowX: "auto",
  },
  globalNavigation: { borderRight: "1px solid var(--dn-color-border)" },
  sidebar: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    minHeight: 0,
    minWidth: "15rem",
    overflow: "hidden",
  },
  sidebarHeader: {
    borderBottom: "1px solid var(--dn-color-border)",
    padding: "0.5rem",
  },
  databaseButton: { justifyContent: "flex-start", width: "100%" },
  schemaTree: { minHeight: 0, overflow: "auto", padding: "0.5rem" },
  savedQueries: {
    borderBottom: "none",
    borderLeft: "none",
    borderRight: "none",
  },
  savedQueriesTitle: {
    display: "block",
    padding: "0.125rem 0.375rem 0.375rem",
  },
  mainArea: {
    background: "var(--dn-color-surface-raised)",
    gridTemplateRows: "minmax(13rem, 0.8fr) auto minmax(0, 1.2fr)",
    minHeight: 0,
  },
  queryPanel: {
    borderBottom: "none",
    minHeight: 0,
    overflow: "hidden",
  },
  queryBuilder: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    height: "100%",
  },
  queryTabBar: {
    padding: "0 0.5rem 0 1rem",
  },
  queryBody: { padding: "1rem" },
  queryLine: {
    background: "var(--dn-color-surface)",
    border: "1px solid var(--dn-color-border)",
    borderRadius: "0.375rem",
    gap: "0.75rem",
    gridTemplateColumns: "5rem 1fr",
    padding: "0.625rem 0.75rem",
  },
  tablePanel: {
    borderTop: "none",
    gridTemplateRows: "auto minmax(0, 1fr)",
    minHeight: 0,
    overflow: "hidden",
  },
  panelTitle: {
    borderBottom: "1px solid var(--dn-color-border)",
    padding: "0.25rem 0.25rem 0.5rem",
  },
  // Panel's `scroll` prop supplies the vertical ScrollArea itself; minHeight: 0
  // is kept here only because it's a CSS grid-item-shrink hack with no Density
  // prop equivalent (same pattern as leftColumnPanel/alertTimelineCard in
  // MetricsDashboardExample.tsx and messages in AiChatAppExample.tsx) — without
  // it this grid row would grow to fit all table rows instead of scrolling.
  tableScrollPanel: { minHeight: 0 },
  table: { fontSize: "var(--dn-size-sm-font)", width: "100%" },
  recordInspector: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    minHeight: 0,
    minWidth: "17rem",
    overflow: "hidden",
  },
  inspectorHeader: {
    borderBottom: "1px solid var(--dn-color-border)",
    padding: "0.75rem 1rem",
  },
  closeButton: { marginRight: "-0.25rem" },
  properties: { minHeight: 0, overflow: "auto", padding: "0.75rem 1rem" },
  globalNavFooter: {
    justifyItems: "center",
    padding: "0.5rem 0",
  },
} as const;
