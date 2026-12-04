import { useId, useMemo, useState } from "react";
import {
  Avatar,
  Breadcrumb,
  Button,
  Canvas,
  DataTable,
  Input,
  Navigation,
  Progress,
  Separator,
  Select,
  Table,
  Text,
  ToggleGroup,
  View,
} from "density-ui/react";
import type { DataTableColumn } from "density-ui/react";
import {
  ArrowDownToLine,
  Clock,
  Cloud,
  HardDrive,
  Filter,
  Monitor,
  LayoutList,
  LayoutGrid,
  MoreHorizontal,
  Search,
  Settings,
  Share2,
  Plus,
  PanelRight,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";

import { administratorPortrait } from "../../examplePortraits";
import { ExampleFileIcon, exampleFileIconLicense } from "../../ExampleFileIcon";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { StudioMark } from "../StudioMark";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "./file-browser.css";

type FileKind = "Folder" | "Document" | "Spreadsheet" | "Image" | "PDF";
type WorkspaceFile = {
  id: string;
  name: string;
  owner: string;
  created: string;
  modified: string;
  bytes: number;
  kind: FileKind;
  children?: WorkspaceFile[];
};

const fileFixtures: WorkspaceFile[] = [
  {
    id: "product",
    name: "Product",
    owner: "Maya Chen",
    created: "2026-10-06",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "launch",
        name: "Launch",
        owner: "Maya Chen",
        created: "2026-10-07",
        modified: "2026-11-20",
        bytes: 0,
        kind: "Folder",
        children: [
          {
            id: "checklist",
            name: "Launch checklist.docx",
            owner: "Maya Chen",
            created: "2026-10-08",
            modified: "2026-11-20",
            bytes: 48000,
            kind: "Document",
          },
          {
            id: "messaging",
            name: "Messaging.docx",
            owner: "Leo Martin",
            created: "2026-10-09",
            modified: "2026-11-19",
            bytes: 32000,
            kind: "Document",
          },
          {
            id: "timeline",
            name: "Timeline.xlsx",
            owner: "Emma Thomas",
            created: "2026-10-10",
            modified: "2026-11-18",
            bytes: 86000,
            kind: "Spreadsheet",
          },
        ],
      },
      {
        id: "research",
        name: "Research",
        owner: "Leo Martin",
        created: "2026-10-11",
        modified: "2026-11-17",
        bytes: 0,
        kind: "Folder",
        children: [
          {
            id: "interviews",
            name: "Interview notes.docx",
            owner: "Leo Martin",
            created: "2026-10-12",
            modified: "2026-11-17",
            bytes: 64000,
            kind: "Document",
          },
          {
            id: "findings",
            name: "Research findings.pdf",
            owner: "Leo Martin",
            created: "2026-10-13",
            modified: "2026-11-16",
            bytes: 2400000,
            kind: "PDF",
          },
        ],
      },
      {
        id: "roadmap",
        name: "Roadmap.xlsx",
        owner: "Maya Chen",
        created: "2026-10-14",
        modified: "2026-11-19",
        bytes: 128000,
        kind: "Spreadsheet",
      },
      {
        id: "brief",
        name: "Project brief.docx",
        owner: "Maya Chen",
        created: "2026-10-15",
        modified: "2026-11-20",
        bytes: 56000,
        kind: "Document",
      },
    ],
  },
  {
    id: "brand",
    name: "Brand",
    owner: "Emma Thomas",
    created: "2026-10-16",
    modified: "2026-11-19",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "guidelines",
        name: "Brand guidelines.pdf",
        owner: "Emma Thomas",
        created: "2026-10-17",
        modified: "2026-11-19",
        bytes: 4800000,
        kind: "PDF",
      },
      {
        id: "wordmark",
        name: "Wordmark.png",
        owner: "Emma Thomas",
        created: "2026-10-18",
        modified: "2026-11-18",
        bytes: 960000,
        kind: "Image",
      },
      {
        id: "cover",
        name: "Cover image.png",
        owner: "Emma Thomas",
        created: "2026-10-19",
        modified: "2026-11-16",
        bytes: 3200000,
        kind: "Image",
      },
    ],
  },
  {
    id: "operations",
    name: "Operations",
    owner: "Alex Rivera",
    created: "2026-10-20",
    modified: "2026-11-18",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "onboarding",
        name: "Team onboarding.docx",
        owner: "Alex Rivera",
        created: "2026-10-21",
        modified: "2026-11-18",
        bytes: 42000,
        kind: "Document",
      },
      {
        id: "suppliers",
        name: "Suppliers.xlsx",
        owner: "Alex Rivera",
        created: "2026-10-22",
        modified: "2026-11-14",
        bytes: 76000,
        kind: "Spreadsheet",
      },
    ],
  },
  {
    id: "budget",
    name: "Budget.xlsx",
    owner: "Alex Rivera",
    created: "2026-10-23",
    modified: "2026-11-20",
    bytes: 154000,
    kind: "Spreadsheet",
  },
  {
    id: "meeting",
    name: "Team meeting.docx",
    owner: "You",
    created: "2026-10-24",
    modified: "2026-11-19",
    bytes: 28000,
    kind: "Document",
  },
  {
    id: "proposal",
    name: "Workspace proposal.pdf",
    owner: "You",
    created: "2026-10-05",
    modified: "2026-11-18",
    bytes: 1800000,
    kind: "PDF",
  },
  {
    id: "photo",
    name: "Team photo.png",
    owner: "Emma Thomas",
    created: "2026-10-06",
    modified: "2026-11-15",
    bytes: 6200000,
    kind: "Image",
  },
  {
    id: "finance",
    name: "Finance",
    owner: "Alex Rivera",
    created: "2026-10-07",
    modified: "2026-11-18",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "expenses",
        name: "Expenses.xlsx",
        owner: "Alex Rivera",
        created: "2026-10-09",
        modified: "2026-11-18",
        bytes: 94000,
        kind: "Spreadsheet",
      },
      {
        id: "invoices",
        name: "Invoice summary.pdf",
        owner: "Alex Rivera",
        created: "2026-10-12",
        modified: "2026-11-17",
        bytes: 640000,
        kind: "PDF",
      },
    ],
  },
  {
    id: "reports",
    name: "Reports",
    owner: "Maya Chen",
    created: "2026-10-08",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "weekly-report",
        name: "Weekly report.docx",
        owner: "Maya Chen",
        created: "2026-10-20",
        modified: "2026-11-20",
        bytes: 38000,
        kind: "Document",
      },
      {
        id: "review",
        name: "Quarterly review.pdf",
        owner: "Maya Chen",
        created: "2026-10-22",
        modified: "2026-11-16",
        bytes: 2100000,
        kind: "PDF",
      },
    ],
  },
  {
    id: "goals",
    name: "Team goals.docx",
    owner: "You",
    created: "2026-10-12",
    modified: "2026-11-19",
    bytes: 44000,
    kind: "Document",
  },
  {
    id: "schedule",
    name: "Workshop schedule.xlsx",
    owner: "Emma Thomas",
    created: "2026-10-15",
    modified: "2026-11-17",
    bytes: 58000,
    kind: "Spreadsheet",
  },
  {
    id: "welcome",
    name: "Welcome guide.pdf",
    owner: "Alex Rivera",
    created: "2026-10-10",
    modified: "2026-11-14",
    bytes: 1200000,
    kind: "PDF",
  },
  {
    id: "workspace-photo",
    name: "Workspace photo.png",
    owner: "Emma Thomas",
    created: "2026-10-18",
    modified: "2026-11-15",
    bytes: 4200000,
    kind: "Image",
  },
  {
    id: "feedback",
    name: "Customer feedback.docx",
    owner: "Leo Martin",
    created: "2026-10-16",
    modified: "2026-11-18",
    bytes: 72000,
    kind: "Document",
  },
  {
    id: "workspace-research",
    name: "Research",
    owner: "Leo Martin",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-survey-summary-pdf",
        name: "Survey summary.pdf",
        owner: "Leo Martin",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 240000,
        kind: "PDF",
      },
      {
        id: "workspace-usability-sessions-docx",
        name: "Usability sessions.docx",
        owner: "Leo Martin",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 96000,
        kind: "Document",
      },
      {
        id: "workspace-study-schedule-xlsx",
        name: "Study schedule.xlsx",
        owner: "Leo Martin",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 144000,
        kind: "Spreadsheet",
      },
    ],
  },
  {
    id: "workspace-engineering",
    name: "Engineering",
    owner: "Alex Rivera",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-api-migration-guide-docx",
        name: "API migration guide.docx",
        owner: "Alex Rivera",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 48000,
        kind: "Document",
      },
      {
        id: "workspace-system-inventory-xlsx",
        name: "System inventory.xlsx",
        owner: "Alex Rivera",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 96000,
        kind: "Spreadsheet",
      },
      {
        id: "workspace-service-topology-png",
        name: "Service topology.png",
        owner: "Alex Rivera",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 720000,
        kind: "Image",
      },
    ],
  },
  {
    id: "workspace-marketing",
    name: "Marketing",
    owner: "Emma Thomas",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-campaign-brief-docx",
        name: "Campaign brief.docx",
        owner: "Emma Thomas",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 48000,
        kind: "Document",
      },
      {
        id: "workspace-channel-plan-xlsx",
        name: "Channel plan.xlsx",
        owner: "Emma Thomas",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 96000,
        kind: "Spreadsheet",
      },
      {
        id: "workspace-creative-direction-pdf",
        name: "Creative direction.pdf",
        owner: "Emma Thomas",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 720000,
        kind: "PDF",
      },
    ],
  },
  {
    id: "workspace-sales",
    name: "Sales",
    owner: "Maya Chen",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-account-plan-docx",
        name: "Account plan.docx",
        owner: "Maya Chen",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 48000,
        kind: "Document",
      },
      {
        id: "workspace-pipeline-forecast-xlsx",
        name: "Pipeline forecast.xlsx",
        owner: "Maya Chen",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 96000,
        kind: "Spreadsheet",
      },
      {
        id: "workspace-sales-playbook-pdf",
        name: "Sales playbook.pdf",
        owner: "Maya Chen",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 720000,
        kind: "PDF",
      },
    ],
  },
  {
    id: "workspace-people",
    name: "People",
    owner: "Maya Chen",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-hiring-plan-xlsx",
        name: "Hiring plan.xlsx",
        owner: "Maya Chen",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 48000,
        kind: "Spreadsheet",
      },
      {
        id: "workspace-employee-handbook-pdf",
        name: "Employee handbook.pdf",
        owner: "Maya Chen",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 480000,
        kind: "PDF",
      },
    ],
  },
  {
    id: "workspace-legal",
    name: "Legal",
    owner: "Alex Rivera",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-vendor-agreements-pdf",
        name: "Vendor agreements.pdf",
        owner: "Alex Rivera",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 240000,
        kind: "PDF",
      },
      {
        id: "workspace-privacy-review-docx",
        name: "Privacy review.docx",
        owner: "Alex Rivera",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 96000,
        kind: "Document",
      },
    ],
  },
  {
    id: "workspace-customer-success",
    name: "Customer success",
    owner: "Leo Martin",
    created: "2026-11-01",
    modified: "2026-11-20",
    bytes: 0,
    kind: "Folder",
    children: [
      {
        id: "workspace-customer-health-xlsx",
        name: "Customer health.xlsx",
        owner: "Leo Martin",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 48000,
        kind: "Spreadsheet",
      },
      {
        id: "workspace-support-playbook-docx",
        name: "Support playbook.docx",
        owner: "Leo Martin",
        created: "2026-11-02",
        modified: "2026-11-20",
        bytes: 96000,
        kind: "Document",
      },
    ],
  },
  {
    id: "workspace-release-notes-docx",
    name: "Release notes.docx",
    owner: "Leo Martin",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 48000,
    kind: "Document",
  },
  {
    id: "workspace-launch-timeline-xlsx",
    name: "Launch timeline.xlsx",
    owner: "Alex Rivera",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 96000,
    kind: "Spreadsheet",
  },
  {
    id: "workspace-architecture-overview-pdf",
    name: "Architecture overview.pdf",
    owner: "Emma Thomas",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 720000,
    kind: "PDF",
  },
  {
    id: "workspace-campaign-cover-png",
    name: "Campaign cover.png",
    owner: "Maya Chen",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 960000,
    kind: "Image",
  },
  {
    id: "workspace-directory-update-docx",
    name: "Directory update.docx",
    owner: "Maya Chen",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 240000,
    kind: "Document",
  },
  {
    id: "workspace-procurement-plan-xlsx",
    name: "Procurement plan.xlsx",
    owner: "Alex Rivera",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 288000,
    kind: "Spreadsheet",
  },
  {
    id: "workspace-workspace-diagram-png",
    name: "Workspace diagram.png",
    owner: "Leo Martin",
    created: "2026-11-02",
    modified: "2026-11-20",
    bytes: 1680000,
    kind: "Image",
  },
];

function alphabetizeFiles(rows: WorkspaceFile[]): WorkspaceFile[] {
  return rows
    .map((file) =>
      file.children
        ? { ...file, children: alphabetizeFiles(file.children) }
        : file,
    )
    .sort((left, right) => left.name.localeCompare(right.name, "en"));
}

// Interactive sorting belongs to the table; its source order starts alphabetically.
const files = alphabetizeFiles(fileFixtures);

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function fileSize(file: WorkspaceFile): string {
  if (file.kind === "Folder") return "—";
  return file.bytes >= 1000000
    ? `${(file.bytes / 1000000).toFixed(1)} MB`
    : `${Math.round(file.bytes / 1000)} KB`;
}

function flattenFiles(rows: WorkspaceFile[]): WorkspaceFile[] {
  return rows.flatMap((row) => [row, ...flattenFiles(row.children ?? [])]);
}

function searchFiles(rows: WorkspaceFile[], query: string): WorkspaceFile[] {
  return rows.flatMap((row) => {
    if (row.name.toLowerCase().includes(query)) return [row];
    const children = searchFiles(row.children ?? [], query);
    return children.length > 0 ? [{ ...row, children }] : [];
  });
}

const allFiles = flattenFiles(files);
const columns: DataTableColumn<WorkspaceFile>[] = [
  {
    id: "name",
    header: "Name",
    accessor: (file) => file.name,
    cell: (file) => (
      <View
        orientation="horizontal"
        padding="none"
        gap="sm"
        align="center"
        width="auto"
      >
        <ExampleFileIcon
          name={file.name}
          folder={file.kind === "Folder"}
          size={16}
        />
        <Text>{file.name}</Text>
      </View>
    ),
  },
  { id: "owner", header: "Owner", accessor: (file) => file.owner },
  {
    id: "modified",
    header: "Modified",
    accessor: (file) => file.modified,
    cell: (file) => (
      <Text emphasis="secondary">
        {dateFormatter.format(new Date(file.modified))}
      </Text>
    ),
  },
  {
    id: "size",
    header: "Size",
    accessor: (file) => file.bytes,
    cell: (file) => <Text emphasis="secondary">{fileSize(file)}</Text>,
  },
  {
    id: "kind",
    header: "Kind",
    accessor: (file) => file.kind,
    cell: (file) => <Text emphasis="secondary">{file.kind}</Text>,
  },
];

function FileDetails({
  file,
  id,
  width,
}: {
  file: WorkspaceFile;
  id: string;
  width: number | undefined;
}) {
  return (
    <View
      role="complementary"
      id={id}
      aria-label="File details"
      // eslint-disable-next-line examples/no-raw-styles -- Apply the saved pane width while reserving room for the file table.
      style={{
        flexBasis: `min(${width ?? 288}px, max(0px, calc(100% - 26rem)))`,
      }}
      width="auto"
      flex="fixed"
      padding="lg"
      gap="xl"
      overflow="auto"
    >
      <View
        orientation="horizontal"
        padding="none"
        align="center"
        justify="between"
      >
        <Text as="h2" title>
          {file.name}
        </Text>
        <View
          orientation="horizontal"
          padding="none"
          width="auto"
          align="center"
          gap="sm"
        >
          <Button appearance="ghost" emphasis="secondary" size="sm">
            <Share2 size={14} />
            Share
          </Button>
          <Button
            aria-label="More file actions"
            square
            appearance="ghost"
            size="sm"
          >
            <MoreHorizontal size={16} />
          </Button>
        </View>
      </View>
      <View padding="none" gap="2xl">
        <View
          className="file-browser-document-preview"
          flex="fixed"
          padding="none"
        >
          <Canvas
            role="img"
            aria-label={`Document preview for ${file.name}`}
            background={null}
            depth={-1}
          >
            <View height="full" padding="lg" align="center" justify="center">
              <View
                className="file-browser-document-sheet"
                depth={2}
                flex="fixed"
                padding="none"
              />
            </View>
          </Canvas>
        </View>
        <Button appearance="filled" emphasis="primary" size="lg">
          <ArrowDownToLine size={20} />
          Download
        </Button>
      </View>
      <Separator gap="md" />
      <View padding="none" gap="md">
        <Text title size="sm">
          File information
        </Text>
        <Table
          aria-label="File information"
          size="sm"
          scroll={false}
          columns={[
            { key: "label", header: "Property", rowHeader: true },
            { key: "value", header: "Value" },
          ]}
          rows={[
            { label: "Owner", value: file.owner },
            { label: "Kind", value: file.kind },
            { label: "Size", value: fileSize(file) },
            { label: "Access", value: "Workspace members" },
          ]}
        />
      </View>
      <Table
        aria-label="File dates"
        emphasis="tertiary"
        size="sm"
        scroll={false}
        columns={[
          { key: "label", header: "Date", rowHeader: true },
          { key: "value", header: "Value" },
        ]}
        rows={[
          {
            label: "Created",
            value: dateFormatter.format(new Date(file.created)),
          },
          {
            label: "Modified",
            value: dateFormatter.format(new Date(file.modified)),
          },
        ]}
      />
    </View>
  );
}

export default function FileBrowserExample() {
  const detailsId = useId();
  const navigationId = useId();
  const [{ details: detailsWidth, navigation: navigationWidth }, setPaneSize] =
    useExamplePaneSizes("file-browser");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sharingFilter, setSharingFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [expandedRowIds, setExpandedRowIds] = useState<string[]>([]);
  const [showDetails, setShowDetails] = useState(true);
  const [activeFile, setActiveFile] = useState<WorkspaceFile>(
    allFiles.find((file) => file.id === "brief")!,
  );
  const normalizedQuery = query.trim().toLowerCase();
  const visibleFiles = useMemo(
    () => (normalizedQuery ? searchFiles(files, normalizedQuery) : files),
    [normalizedQuery],
  );
  // Search expands its result paths without replacing the user's browsing state.
  const displayedExpandedIds = normalizedQuery
    ? flattenFiles(visibleFiles)
        .filter((file) => file.children?.length)
        .map((file) => file.id)
    : expandedRowIds;
  const resultCount = flattenFiles(visibleFiles).length;

  return (
    <View
      className="example-app-root"
      aria-label="File browser example"
      data-file-icon-license={exampleFileIconLicense}
      depth={0}
      padding="none"
      gap="none"
      height="full"
      overflow="hidden"
    >
      <View
        role="toolbar"
        aria-label="File browser toolbar"
        layout="grid"
        columns={["fill", "auto", "fill"]}
        orientation="horizontal"
        align="center"
        justify="between"
        border="block-end"
        gap="lg"
        padding="md"
        flex="fixed"
      >
        <View
          orientation="horizontal"
          align="center"
          padding="none"
          gap="sm"
          width="auto"
        >
          <StudioMark label="Studio" />
          <Text as="h1" title>
            Northstar drive
          </Text>
        </View>

        <View
          orientation="horizontal"
          padding="none"
          width="auto"
          flex="fixed"
          align="center"
          gap="sm"
        >
          <Input
            // Native character sizing widens the field without changing Density's control size.
            render={<input size={30} />}
            type="search"
            aria-label="Search files"
            placeholder="Search files"
            appearance="filled"
            emphasis="secondary"
            value={query}
            onValueChange={setQuery}
            childrenStart={<Search size={16} />}
            childrenEnd={
              query ? (
                <Button
                  aria-label="Clear search"
                  square
                  appearance="ghost"
                  size="xs"
                  onClick={() => setQuery("")}
                >
                  <X size={14} />
                </Button>
              ) : undefined
            }
          />
        </View>
        <View
          orientation="horizontal"
          padding="none"
          align="center"
          justify="end"
          gap="sm"
        >
          <Button appearance="outline" emphasis="secondary">
            Upgrade
          </Button>
          <Button
            appearance="ghost"
            emphasis="secondary"
            square
            aria-label="Settings"
          >
            <Settings size={18} />
          </Button>
          <Avatar
            alt="Workspace administrator"
            src={administratorPortrait.src}
            fallback="JD"
            size="sm"
          />
        </View>
      </View>
      <View
        orientation="horizontal"
        padding="none"
        gap="none"
        flex="fill"
        overflow="hidden"
      >
        <View
          role="group"
          id={navigationId}
          aria-label="File navigation"
          // Keep the saved sidebar width within the space left around the file table.
          // eslint-disable-next-line examples/no-raw-styles -- Approved: Density has no equivalent state-derived sizing prop for fitting the saved sidebar width around the file table.
          style={{
            flexBasis:
              navigationWidth === undefined
                ? undefined
                : `min(${navigationWidth}px, max(0px, calc(100% - 26rem - 1px)))`,
          }}
          width="auto"
          flex="fixed"
          padding="md"
          gap="xl"
          overflow="hidden"
        >
          <View padding="none" flex="fixed">
            <Button appearance="filled" emphasis="primary" size="lg">
              <Plus size={20} />
              New
            </Button>
          </View>
          <View flex="fill" padding="none" gap="lg" overflow="hidden">
            <View flex="fill" padding="none" gap="none" overflow="auto">
              <View flex="fixed" padding="none" gap="lg">
                <Navigation
                  aria-label="Workspace navigation"
                  orientation="vertical"
                  activeId="all"
                  size="sm"
                  padding="lg"
                  gap="xs"
                  items={[
                    {
                      id: "all",
                      label: "All files",
                      childrenStart: <Monitor size={16} />,
                    },
                    {
                      id: "workspace",
                      label: "Cloud files",
                      childrenStart: <Cloud size={16} />,
                    },
                    {
                      id: "recent",
                      label: "Recent",
                      childrenStart: <Clock size={16} />,
                    },
                  ]}
                />
                <Navigation
                  aria-label="Shared files"
                  orientation="vertical"
                  activeId="all"
                  size="sm"
                  padding="lg"
                  gap="xs"
                  items={[
                    {
                      id: "shared",
                      label: "Shared with me",
                      childrenStart: <Users size={16} />,
                    },
                    {
                      id: "favorites",
                      label: "Favorites",
                      childrenStart: <Star size={16} />,
                    },
                  ]}
                />
                <Navigation
                  aria-label="Trash"
                  orientation="vertical"
                  activeId="all"
                  size="sm"
                  padding="lg"
                  gap="xs"
                  items={[
                    {
                      id: "trash",
                      label: "Trash",
                      childrenStart: <Trash2 size={16} />,
                    },
                  ]}
                />
                <Text title size="sm" emphasis="tertiary">
                  Team drives
                </Text>
                <Navigation
                  aria-label="Team drives"
                  orientation="vertical"
                  activeId="all"
                  size="sm"
                  padding="lg"
                  gap="xs"
                  items={[
                    {
                      id: "product-drive",
                      label: "Product",
                      childrenStart: <HardDrive size={16} />,
                    },
                    {
                      id: "design-drive",
                      label: "Design",
                      childrenStart: <HardDrive size={16} />,
                    },
                    {
                      id: "operations-drive",
                      label: "Operations",
                      childrenStart: <HardDrive size={16} />,
                    },
                  ]}
                />
                <Text title size="sm" emphasis="tertiary">
                  Favorites
                </Text>
                <Navigation
                  aria-label="Saved favorites"
                  orientation="vertical"
                  activeId="all"
                  size="sm"
                  padding="lg"
                  gap="xs"
                  items={[
                    {
                      id: "product",
                      label: "Product",
                      childrenStart: (
                        <ExampleFileIcon name="Product" folder size={16} />
                      ),
                    },
                    {
                      id: "brand",
                      label: "Brand",
                      childrenStart: (
                        <ExampleFileIcon name="Brand" folder size={16} />
                      ),
                    },
                    {
                      id: "checklist",
                      label: "Launch checklist",
                      childrenStart: (
                        <ExampleFileIcon
                          name="Launch checklist.docx"
                          size={16}
                        />
                      ),
                    },
                  ]}
                />
              </View>
            </View>
            <View padding="none" gap="sm" flex="fixed">
              <Text size="sm" emphasis="secondary">
                Storage
              </Text>
              <Progress
                value={32}
                aria-label="Storage used"
                size="sm"
                emphasis="tertiary"
              />
              <Text size="xs" emphasis="tertiary">
                3.2 GB of 10 GB used
              </Text>
            </View>
          </View>
        </View>
        <ExampleResizeRail
          label="Resize file navigation"
          controls={navigationId}
          orientation="vertical"
          controlledSide="before"
          minRem={12}
          otherMinRem={26}
          onResize={(width) => setPaneSize("navigation", width)}
        />
        <View
          orientation="horizontal"
          padding="none"
          gap="none"
          flex="fill"
          overflow="hidden"
        >
          <View
            role="main"
            aria-label="Workspace files"
            padding="none"
            gap="none"
            flex="fill"
            overflow="hidden"
          >
            <View
              padding="lg"
              border="block-end"
              flex="fixed"
              orientation="horizontal"
              justify="between"
              align="center"
              gap="lg"
              wrap
            >
              <Breadcrumb
                aria-label="File location"
                size="lg"
                items={[
                  {
                    label: "Northstar workspace",
                    content: (
                      <Button appearance="ghost" emphasis="secondary" size="sm">
                        <ExampleFileIcon
                          name="Northstar workspace"
                          folder
                          size={20}
                        />
                        Northstar workspace
                      </Button>
                    ),
                  },
                  {
                    label: "All files",
                    content: (
                      <Button
                        appearance="ghost"
                        emphasis="secondary"
                        size="sm"
                        aria-current="page"
                      >
                        <ExampleFileIcon name="All files" folder size={20} />
                        All files
                      </Button>
                    ),
                  },
                ]}
              />
              <View
                aria-label="File view controls"
                orientation="horizontal"
                padding="none"
                width="auto"
                align="center"
                gap="3xl"
                wrap
              >
                <Text size="sm" emphasis="tertiary">
                  {normalizedQuery
                    ? `${resultCount} ${resultCount === 1 ? "item" : "items"} in results`
                    : `${allFiles.length} items`}
                </Text>
                <ToggleGroup
                  aria-label="File view"
                  value={["list"]}
                  appearance="filled"
                  emphasis="secondary"
                  size="sm"
                  items={[
                    {
                      value: "list",
                      label: <LayoutList size={16} aria-hidden="true" />,
                      "aria-label": "List view",
                    },
                    {
                      value: "grid",
                      label: <LayoutGrid size={16} aria-hidden="true" />,
                      "aria-label": "Grid view",
                    },
                  ]}
                />
                <Button
                  appearance="ghost"
                  emphasis="tertiary"
                  square
                  size="sm"
                  aria-label={
                    showDetails ? "Hide file details" : "Show file details"
                  }
                  aria-expanded={showDetails}
                  aria-controls={detailsId}
                  onClick={() => setShowDetails((visible) => !visible)}
                >
                  <PanelRight size={16} aria-hidden="true" />
                </Button>
              </View>
            </View>
            <View
              aria-label="File filters"
              orientation="horizontal"
              align="center"
              padding="md"
              border="block-end"
              gap="lg"
              flex="fixed"
              wrap
            >
              <Select
                aria-label="Type"
                appearance="ghost"
                emphasis="tertiary"
                size="sm"
                value={typeFilter}
                onValueChange={(value) => {
                  if (typeof value === "string") setTypeFilter(value);
                }}
                items={[
                  { value: "all", title: "Type" },
                  { value: "folders", title: "Folders" },
                  { value: "documents", title: "Documents" },
                  { value: "spreadsheets", title: "Spreadsheets" },
                  { value: "images", title: "Images" },
                  { value: "pdf", title: "PDFs" },
                ]}
              />
              <Select
                aria-label="Sharing"
                appearance="ghost"
                emphasis="tertiary"
                size="sm"
                value={sharingFilter}
                onValueChange={(value) => {
                  if (typeof value === "string") setSharingFilter(value);
                }}
                items={[
                  { value: "all", title: "Sharing" },
                  { value: "private", title: "Private" },
                  { value: "workspace", title: "Workspace" },
                  { value: "external", title: "Shared externally" },
                ]}
              />
              <Select
                aria-label="Time"
                appearance="ghost"
                emphasis="tertiary"
                size="sm"
                value={dateFilter}
                onValueChange={(value) => {
                  if (typeof value === "string") setDateFilter(value);
                }}
                items={[
                  { value: "all", title: "Time" },
                  { value: "week", title: "Past 7 days" },
                  { value: "month", title: "Past 30 days" },
                  { value: "year", title: "Past year" },
                ]}
              />
              <Button
                aria-label="Filters"
                appearance="ghost"
                emphasis="tertiary"
                size="sm"
                square
              >
                <Filter aria-hidden="true" size={16} />
              </Button>
            </View>
            <DataTable
              aria-label="Files"
              rows={visibleFiles}
              columns={columns}
              getRowId={(file) => file.id}
              getSubRows={(file) => file.children}
              expansionColumnId="name"
              expandedRowIds={displayedExpandedIds}
              onExpandedRowIdsChange={
                normalizedQuery ? undefined : setExpandedRowIds
              }
              onRowClick={(file) =>
                setActiveFile(
                  allFiles.find((original) => original.id === file.id)!,
                )
              }
              isRowActive={(file) => file.id === activeFile.id}
              pagination="never"
              size="sm"
              padding="sm"
              hover
              emptyState={{
                title: "No files found",
                subtitle: "Try another file or folder name.",
              }}
            />
          </View>
          {showDetails && (
            <>
              <ExampleResizeRail
                label="Resize file details"
                controls={detailsId}
                orientation="vertical"
                controlledSide="after"
                minRem={16}
                otherMinRem={26}
                onResize={(width) => setPaneSize("details", width)}
              />
              <FileDetails
                file={activeFile}
                id={detailsId}
                width={detailsWidth}
              />
            </>
          )}
        </View>
      </View>
      <View
        role="status"
        aria-label="File browser status"
        orientation="horizontal"
        padding="sm"
        border="block-start"
        justify="between"
        emphasis="tertiary"
        size="xs"
        flex="fixed"
      >
        <Text>
          {allFiles.filter((file) => file.kind !== "Folder").length} files ·
          Northstar workspace
        </Text>
        <Text>Available offline</Text>
      </View>
    </View>
  );
}
