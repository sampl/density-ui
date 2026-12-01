// cspell:ignore amet
import { useState, type ReactNode } from "react";
import {
  Accordion,
  Alert,
  Breadcrumb,
  CameraPreview,
  Canvas,
  CanvasOverlay,
  ChatMessage,
  CheckboxCards,
  CheckboxGroup,
  Content,
  DataTable,
  EmptyState,
  ErrorState,
  Field,
  Heading,
  InfoHover,
  List,
  RadioCards,
  Ruler,
  Select,
  Skeleton,
  View,
} from "density-ui/react";
import { FileText, TriangleAlert } from "lucide-react";
import cameraStill from "../examples/components/camera-preview/camera-still.svg?url";
import {
  columns,
  getRowId,
  rows,
} from "../examples/components/data-table/data";
import { indexLayoutPreviewOverrides } from "./IndexCatalogLayoutPreviews";

function AccordionPreview() {
  return (
    <Accordion
      style={{ inlineSize: "min(100%, 11rem)" }}
      items={[
        {
          id: "overview",
          label: "Overview",
          chevronPosition: "end",
          content: <Skeleton style={{ width: "70%" }} />,
        },
        {
          id: "activity",
          label: "Activity",
          chevronPosition: "end",
          content: <Skeleton style={{ width: "70%" }} />,
        },
      ]}
    />
  );
}

function AlertPreview() {
  return (
    <Alert
      dismissable
      title={
        <>
          {/* Reserve space for the absolutely positioned close button. */}
          <div
            style={{
              paddingInlineEnd:
                "calc(var(--dn-size-current-height) + var(--dn-size-current-gap))",
            }}
          >
            <Heading
              padding="none"
              title="Changes saved"
              subtitle="Your workspace is up to date."
            />
          </div>
        </>
      }
    />
  );
}

function BreadcrumbPreview() {
  return (
    <Breadcrumb
      items={[
        { href: "/docs/components/", label: "Components" },
        { label: "Breadcrumb" },
      ]}
    />
  );
}

function CameraPreviewExample() {
  return (
    <CameraPreview
      image={<img src={cameraStill} alt="Mountains beside a lake" />}
      title="Trail camera"
      style={{ width: 240, maxWidth: "100%" }}
    />
  );
}

function CanvasPreview({ overlays }: { overlays?: ReactNode }) {
  return (
    <View padding="md" depth={0} style={{ inlineSize: "min(100%, 12rem)" }}>
      <Canvas
        background="dots"
        depth={-1}
        overlays={overlays}
        style={{ blockSize: "6rem" }}
      />
    </View>
  );
}

function CanvasOverlayPreview() {
  return (
    <CanvasPreview
      overlays={
        <CanvasOverlay position="top-left" padding="md">
          <Select
            aria-label="Canvas layer"
            defaultValue="base"
            items={[
              { value: "base", title: "Base layer" },
              { value: "annotations", title: "Annotations" },
            ]}
            size="sm"
          />
        </CanvasOverlay>
      }
    />
  );
}

function ChatMessagePreview() {
  return (
    <View padding="none" style={{ inlineSize: "min(100%, 13rem)" }}>
      <ChatMessage author="agent" size="sm">
        The report is ready.
      </ChatMessage>
      <ChatMessage author="user" size="sm">
        Thanks, I’ll review it.
      </ChatMessage>
    </View>
  );
}

const projectPhases = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
];

function CheckboxCardsPreview() {
  return (
    <CheckboxCards
      aria-label="Project phases"
      defaultValue={["research"]}
      items={projectPhases}
      rows={2}
      showIndicator
      size="sm"
    />
  );
}

function CheckboxGroupPreview() {
  return (
    <CheckboxGroup
      aria-label="Project phases"
      defaultValue={["research", "design"]}
      items={[
        { value: "research", title: "Research" },
        { value: "design", title: "Design" },
        { value: "build", title: "Build" },
        { value: "launch", title: "Launch" },
      ]}
    />
  );
}

function RadioCardsPreview() {
  return (
    <RadioCards
      aria-label="Project phases"
      defaultValue="research"
      items={[
        { ...projectPhases[0], subtitle: "Understand the problem" },
        { ...projectPhases[1], subtitle: "Explore a solution" },
      ]}
      rows={2}
      showIndicator
    />
  );
}

const previewRows = rows.slice(0, 2);
const previewColumns = columns.filter((column) => column.id !== "status");

function DataTablePreview() {
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);

  return (
    <DataTable
      rows={previewRows}
      columns={previewColumns}
      getRowId={getRowId}
      selectedRowIds={selectedRowIds}
      onSelectedRowIdsChange={setSelectedRowIds}
      padding="sm"
      pagination="never"
      scroll={false}
      size="sm"
      dividers
      hover
    />
  );
}

function ContentPreview() {
  return (
    <Content size="sm">
      <h3>Heading</h3>
      <p>Lorem ipsum dolor sit amet.</p>
    </Content>
  );
}

function EmptyStatePreview() {
  return <EmptyState title="No employees found" />;
}

function ErrorStatePreview() {
  return (
    <ErrorState
      icon={<TriangleAlert size={24} aria-hidden="true" />}
      title="Unable to load employees"
    />
  );
}

function ListPreview() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "release",
          title: "Release notes",
          childrenStart: <FileText aria-hidden="true" size={16} />,
        },
        {
          id: "roadmap",
          title: "Project roadmap",
          childrenStart: <FileText aria-hidden="true" size={16} />,
        },
      ]}
    />
  );
}

function InfoHoverPreview() {
  return (
    <InfoHover
      tooltip="Includes uploaded files and previous versions."
      aria-label="About storage usage"
    />
  );
}

function RulerPreview() {
  return <Ruler length={160} unitsPerPixel={1} />;
}

function FieldPreview() {
  return (
    <Field label="Project code" hint="Use a short code">
      <Skeleton style={{ width: "100%" }} />
    </Field>
  );
}

export const indexPreviewOverrides = {
  ...indexLayoutPreviewOverrides,
  accordion: AccordionPreview,
  alert: AlertPreview,
  breadcrumb: BreadcrumbPreview,
  "camera-preview": CameraPreviewExample,
  canvas: CanvasPreview,
  "canvas-overlay": CanvasOverlayPreview,
  "chat-message": ChatMessagePreview,
  "checkbox-cards": CheckboxCardsPreview,
  "checkbox-group": CheckboxGroupPreview,
  content: ContentPreview,
  "data-table": DataTablePreview,
  "empty-state": EmptyStatePreview,
  "error-state": ErrorStatePreview,
  field: FieldPreview,
  "info-hover": InfoHoverPreview,
  list: ListPreview,
  "radio-cards": RadioCardsPreview,
  ruler: RulerPreview,
};
