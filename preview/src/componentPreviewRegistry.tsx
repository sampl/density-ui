import * as React from "react";
import {
  Accordion,
  Alert,
  AlertDialog,
  AreaChart,
  Avatar,
  Badge,
  InfoHover,
  KeyboardShortcut,
  Ruler,
  BarChart,
  Breadcrumb,
  Button,
  ButtonGroup,
  CameraPreview,
  Canvas,
  CanvasOverlay,
  ChatInput,
  ChatMessage,
  Checkbox,
  CheckboxCards,
  CheckboxGroup,
  Close,
  Combobox,
  Command,
  Content,
  ContextMenu,
  DataTable,
  EmptyState,
  ErrorState,
  type DataTableProps,
  Dialog,
  Drawer,
  DropdownMenu,
  Fade,
  Field,
  FormActions,
  Heading,
  Heatmap,
  Histogram,
  Input,
  Indicator,
  Text,
  Legend,
  LineChart,
  List,
  MapCompass,
  MapLocationDot,
  MapMarker,
  MapScale,
  MeterLinear,
  Navigation,
  NumberInput,
  DatePicker,
  TimePicker,
  ColorPicker,
  Pagination,
  PieChart,
  Popover,
  PreviewCard,
  Progress,
  MeterRadial,
  RadioCards,
  RadioGroup,
  ResizeRail,
  ScatterPlot,
  ScrollArea,
  Marquee,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Stat,
  Switch,
  Table,
  Tabs,
  Textarea,
  Timeline,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  Tree,
  View,
  Window,
  Zoom,
} from "density-ui/react";

/** Maps every gallery route to the public component it previews. */
export const componentPreviewRegistry: Record<string, React.ElementType> = {
  accordion: Accordion,
  "alert-dialog": AlertDialog,
  alert: Alert,
  "area-chart": AreaChart,
  avatar: Avatar,
  badge: Badge,
  "info-hover": InfoHover,
  "keyboard-shortcut": KeyboardShortcut,
  ruler: Ruler,
  "bar-chart": BarChart,
  breadcrumb: Breadcrumb,
  button: Button,
  "button-group": ButtonGroup,
  "camera-preview": CameraPreview,
  canvas: Canvas,
  "canvas-overlay": CanvasOverlay,
  "chat-input": ChatInput,
  "chat-message": ChatMessage,
  checkbox: Checkbox,
  "checkbox-cards": CheckboxCards,
  "checkbox-group": CheckboxGroup,
  close: Close,
  combobox: Combobox,
  command: Command,
  content: Content,
  "context-menu": ContextMenu,
  "data-table": DataTableSpecimen,
  "empty-state": EmptyState,
  "error-state": ErrorState,
  dialog: Dialog,
  indicator: Indicator,
  drawer: Drawer,
  "dropdown-menu": DropdownMenu,
  fade: Fade,
  field: Field,
  "form-actions": FormActions,
  heading: Heading,
  heatmap: Heatmap,
  histogram: Histogram,
  input: Input,
  text: Text,
  legend: Legend,
  "line-chart": LineChart,
  list: List,
  "map-compass": MapCompass,
  "map-location-dot": MapLocationDot,
  "map-marker": MapMarker,
  "map-scale": MapScale,
  "meter-linear": MeterLinear,
  navigation: Navigation,
  "number-input": NumberInput,
  "date-picker": DatePicker,
  "time-picker": TimePicker,
  "color-picker": ColorPicker,
  pagination: Pagination,
  "pie-chart": PieChart,
  popover: Popover,
  "preview-card": PreviewCard,
  progress: Progress,
  "meter-radial": MeterRadial,
  "radio-cards": RadioCards,
  "radio-group": RadioGroup,
  "resize-rail": ResizeRail,
  "scatter-plot": ScatterPlot,
  "scroll-area": ScrollArea,
  marquee: Marquee,
  select: Select,
  separator: Separator,
  skeleton: Skeleton,
  slider: Slider,
  spinner: Spinner,
  stat: Stat,
  switch: Switch,
  table: Table,
  tabs: Tabs,
  textarea: Textarea,
  timeline: Timeline,
  toast: Toast,
  toggle: Toggle,
  "toggle-group": ToggleGroup,
  tooltip: Tooltip,
  tree: Tree,
  view: View,
  window: Window,
  zoom: Zoom,
};

export const registeredComponentIds = Object.keys(componentPreviewRegistry);

function DataTableSpecimen(
  props: DataTableProps<{
    id: string;
    name: string;
    department: string;
    location: string;
    apps: number;
    status: string;
  }>,
) {
  const [selectedRowIds, setSelectedRowIds] = React.useState(
    props.selectedRowIds ?? [],
  );
  const parentScrolls = props.scroll === false;
  const table = (
    <DataTable
      {...props}
      style={parentScrolls ? undefined : props.style}
      selectedRowIds={selectedRowIds}
      onSelectedRowIdsChange={
        props.onSelectedRowIdsChange ? setSelectedRowIds : undefined
      }
    />
  );

  return parentScrolls ? (
    <ScrollArea
      orientation="both"
      scrollbarVisibility="always"
      style={props.style}
    >
      {table}
    </ScrollArea>
  ) : (
    table
  );
}
