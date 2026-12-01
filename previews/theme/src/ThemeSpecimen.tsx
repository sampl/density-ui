import { type ComponentPropsWithRef, useState } from "react";
import { densityDepths } from "density-ui/core";
import {
  Alert,
  Button,
  Canvas,
  CanvasOverlay,
  Checkbox,
  DataTable,
  Input,
  Legend,
  LineChart,
  Window,
  MapCompass,
  MapLocationDot,
  ResizeRail,
  Separator,
  Skeleton,
  Text,
  View,
} from "density-ui/react";
import { ThemeEffectsSpecimen } from "./ThemeEffectsSpecimen";

const requests = [
  { x: "Mon", y: 38 },
  { x: "Tue", y: 64 },
  { x: "Wed", y: 52 },
  { x: "Thu", y: 81 },
  { x: "Fri", y: 68 },
];

const services = [
  { id: "gateway", name: "API gateway", requests: 1240, status: "Healthy" },
  { id: "auth", name: "Authentication", requests: 830, status: "Healthy" },
  {
    id: "billing",
    name: "Billing worker",
    requests: 12,
    status: "Unavailable",
  },
  { id: "search", name: "Search index", requests: 420, status: "Degraded" },
  { id: "sync", name: "Data sync", requests: 260, status: "Healthy" },
  { id: "events", name: "Event processor", requests: 690, status: "Healthy" },
];

export function ThemeSpecimen({
  effectValues,
  ...props
}: Pick<ComponentPropsWithRef<typeof Window>, "ref"> & {
  "data-dn-theme"?: string;
  "data-dn-debug-mode"?: string;
  effectValues?: Readonly<Record<string, string>>;
}) {
  // Preserve native field and checkbox feedback without adding product workflows.
  const [project, setProject] = useState("Northstar workspace");
  const [owner, setOwner] = useState("Sam Pierce Lolla");
  const [email, setEmail] = useState("sam@");
  const [notifications, setNotifications] = useState(true);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  return (
    <Window
      {...props}
      osControls="mac"
      depth={0}
      data-dn-shadow="lg"
      className="theme-specimen"
      border="border"
      padding="none"
    >
      <View className="theme-specimen-body" padding="none" gap="none">
        <View className="theme-specimen-pane" padding="none">
          <div className="theme-depth-strip" aria-label="Depth surfaces">
            {densityDepths.map((depth) => (
              <View
                depth={depth}
                border="border"
                padding="md"
                key={depth}
                gap="xs"
              >
                <Text title size="xs">
                  Depth {depth}
                </Text>
                <Text size="xs">Primary</Text>
                <Text size="xs" emphasis="secondary">
                  Secondary
                </Text>
                <Text size="xs" emphasis="tertiary">
                  Tertiary
                </Text>
              </View>
            ))}
          </div>
          <ThemeEffectsSpecimen values={effectValues} />
        </View>
        <ResizeRail orientation="horizontal" className="theme-specimen-rail" />

        <div className="theme-specimen-columns">
          <View
            gap="none"
            padding="none"
            role="region"
            aria-label="Project details"
          >
            <View
              padding="md"
              border="none"
              className="theme-specimen-pane"
              depth={-1}
              gap="lg"
            >
              <Input
                label="Project name"
                fieldOrientation="horizontal"
                value={project}
                onValueChange={setProject}
                hint="A name your team will recognize."
                emphasis="primary"
              />
              <Input
                label="Owner"
                fieldOrientation="horizontal"
                value={owner}
                onValueChange={setOwner}
                emphasis="secondary"
              />
              <Input
                label="Contact email"
                fieldOrientation="horizontal"
                value={email}
                onValueChange={setEmail}
                errorMessage="Enter a complete email address."
                appearance="outline"
                emphasis="primary"
              />
              <Input
                label="Workspace ID"
                fieldOrientation="horizontal"
                value="northstar-042"
                readOnly
                appearance="ghost"
                emphasis="primary"
              />
              <Input
                label="Archived project"
                fieldOrientation="horizontal"
                value="Read only archive"
                disabled
                emphasis="secondary"
              />
              <Checkbox
                checked={notifications}
                onCheckedChange={setNotifications}
                subtitle="Get a summary when something changes."
                title={<>Weekly updates</>}
              />
              <Separator />
              <View orientation="horizontal" gap="sm" wrap padding="none">
                <Button emphasis="primary">Save changes</Button>
                <Button emphasis="secondary">Cancel</Button>
                <Button
                  appearance="outline"
                  emphasis="primary"
                  selected
                  aria-pressed="true"
                >
                  Pin project
                </Button>
                <Button appearance="ghost" emphasis="primary">
                  New project
                </Button>
                <Button disabled>Unavailable</Button>
              </View>
              <View orientation="horizontal" gap="sm" wrap padding="none">
                <Button color="success" emphasis="primary">
                  Approve
                </Button>
                <Button color="warning" emphasis="secondary">
                  Review
                </Button>
                <Button
                  color="destructive"
                  appearance="outline"
                  emphasis="primary"
                >
                  Delete
                </Button>
                <Button
                  color="destructive"
                  appearance="ghost"
                  emphasis="primary"
                >
                  Remove access
                </Button>
              </View>
            </View>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />

            <View className="theme-specimen-pane" gap="sm" padding="none">
              <Alert
                color="success"
                title={<>All services are running normally.</>}
              />
              <Alert
                color="warning"
                title={<>Your next review is due tomorrow.</>}
              />
              <Alert
                color="destructive"
                title={<>One connection needs attention.</>}
              />
            </View>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />

            <View
              padding="md"
              border="none"
              className="theme-specimen-pane"
              depth={1}
            >
              <View gap="xs" padding="none">
                <Text emphasis="secondary" size="xs">
                  New York · Last seen just now
                </Text>
              </View>
              <Separator />
              <Text size="xs" emphasis="tertiary">
                Loading the next update
              </Text>
              <Skeleton size="xs" />
            </View>
          </View>

          <ResizeRail className="theme-specimen-column-rail-vertical" />
          <ResizeRail
            orientation="horizontal"
            className="theme-specimen-rail theme-specimen-column-rail-horizontal"
          />

          <View
            gap="none"
            padding="none"
            className="theme-specimen-summary"
            role="region"
            aria-label="Activity and map"
          >
            <View
              padding="md"
              border="none"
              className="theme-specimen-pane"
              depth={-1}
              data-dn-shadow="sm"
              gap="lg"
            >
              <LineChart
                aria-label="Requests by day"
                data={requests}
                height={190}
                padding="none"
              />
              <Legend
                size="sm"
                items={[
                  { color: "chart-1", title: "Product" },
                  { color: "chart-2", title: "Design" },
                  { color: "chart-3", title: "Engineering" },
                  { color: "chart-4", title: "Support" },
                  { color: "chart-5", title: "Research" },
                  { color: "positive", title: "Growing" },
                  { color: "negative", title: "Declining" },
                ]}
              />
            </View>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />

            <View className="theme-specimen-pane" padding="none">
              <Canvas
                className="theme-workspace-map"
                role="region"
                aria-label="Workspace map"
                overlays={
                  <CanvasOverlay position="top-right" surface="transparent">
                    <MapCompass angle={25} />
                  </CanvasOverlay>
                }
              >
                <View
                  className="theme-map-location"
                  align="center"
                  justify="center"
                  padding="none"
                >
                  <MapLocationDot accuracyRadius={18} />
                </View>
              </Canvas>
            </View>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />
            <View className="theme-specimen-pane" padding="none">
              <Text title>Workspace services</Text>
              <View className="theme-specimen-data-table" padding="none">
                <DataTable
                  rows={services}
                  columns={[
                    {
                      id: "name",
                      header: "Service",
                      accessor: (service) => service.name,
                    },
                    {
                      id: "requests",
                      header: "Requests",
                      accessor: (service) => service.requests,
                    },
                    {
                      id: "status",
                      header: "Status",
                      accessor: (service) => service.status,
                      color: (service) =>
                        service.status === "Degraded"
                          ? "warning"
                          : service.status === "Healthy"
                            ? "success"
                            : undefined,
                    },
                  ]}
                  getRowId={(service) => service.id}
                  getRowColor={(service) =>
                    service.status === "Unavailable" ? "destructive" : undefined
                  }
                  selectedRowIds={selectedServiceIds}
                  onSelectedRowIdsChange={setSelectedServiceIds}
                  dividers
                  zebra
                  hover
                />
              </View>
            </View>
          </View>
        </div>
      </View>
    </Window>
  );
}
