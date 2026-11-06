import { useState } from "react";
import {
  Alert,
  Button,
  Canvas,
  CanvasOverlay,
  Checkbox,
  Input,
  Legend,
  LineChart,
  MacTrafficLights,
  MapCompass,
  MapLocationDot,
  Panel,
  ResizeRail,
  Separator,
  Skeleton,
  Text,
  View,
} from "density-ui/react";

const requests = [
  { x: "Mon", y: 38 },
  { x: "Tue", y: 64 },
  { x: "Wed", y: 52 },
  { x: "Thu", y: 81 },
  { x: "Fri", y: 68 },
];

export function ThemeSpecimen() {
  // Preserve native field and checkbox feedback without adding product workflows.
  const [project, setProject] = useState("Northstar workspace");
  const [owner, setOwner] = useState("Sam Pierce Lolla");
  const [email, setEmail] = useState("sam@");
  const [notifications, setNotifications] = useState(true);

  return (
    <Panel
      className="theme-specimen"
      border="border"
      padding={false}
      gap="none"
    >
      <View
        orientation="horizontal"
        align="center"
        padding
        className="theme-specimen-toolbar"
      >
        <MacTrafficLights />
      </View>

      <View className="theme-specimen-body" padding={false} gap="none">
        <View className="theme-specimen-pane" padding={false}>
          <div className="theme-depth-strip" aria-label="Depth surfaces">
            {(["1", "2", "3", "4", "5", "6", "7"] as const).map((depth) => (
              <Panel depth={depth} border="border" padding key={depth} gap="xs">
                <Text title size="xs">
                  Depth {depth}
                </Text>
                <Text size="xs">Primary</Text>
                <Text size="xs" emphasis="secondary">
                  Secondary
                </Text>
                <Text size="xs" emphasis="ghost-tertiary">
                  Tertiary
                </Text>
              </Panel>
            ))}
          </div>
        </View>
        <ResizeRail orientation="horizontal" className="theme-specimen-rail" />

        <div className="theme-specimen-columns">
          <View
            gap="none"
            padding={false}
            role="region"
            aria-label="Project details"
          >
            <Panel className="theme-specimen-pane" depth="2" gap="lg">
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
                emphasis="outline"
              />
              <Input
                label="Workspace ID"
                fieldOrientation="horizontal"
                value="northstar-042"
                readOnly
                emphasis="ghost-primary"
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
              >
                Weekly updates
              </Checkbox>
              <Separator />
              <View orientation="horizontal" gap="sm" wrap padding={false}>
                <Button emphasis="primary">Save changes</Button>
                <Button emphasis="secondary">Cancel</Button>
                <Button emphasis="outline" selected aria-pressed="true">
                  Pin project
                </Button>
                <Button emphasis="ghost-primary">New project</Button>
                <Button disabled>Unavailable</Button>
              </View>
              <View orientation="horizontal" gap="sm" wrap padding={false}>
                <Button color="success" emphasis="primary">
                  Approve
                </Button>
                <Button color="warning" emphasis="secondary">
                  Review
                </Button>
                <Button color="destructive" emphasis="outline">
                  Delete
                </Button>
                <Button color="destructive" emphasis="ghost-primary">
                  Remove access
                </Button>
              </View>
            </Panel>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />

            <View className="theme-specimen-pane" gap="sm" padding={false}>
              <Alert color="success">All services are running normally.</Alert>
              <Alert color="warning">Your next review is due tomorrow.</Alert>
              <Alert color="destructive">One connection needs attention.</Alert>
            </View>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />

            <Panel className="theme-specimen-pane" depth="3">
              <View gap="xs" padding={false}>
                <Text emphasis="secondary" size="xs">
                  New York · Last seen just now
                </Text>
              </View>
              <Separator />
              <Text size="xs" emphasis="ghost-tertiary">
                Loading the next update
              </Text>
              <Skeleton size="xs" />
            </Panel>
          </View>

          <ResizeRail className="theme-specimen-column-rail-vertical" />
          <ResizeRail
            orientation="horizontal"
            className="theme-specimen-rail theme-specimen-column-rail-horizontal"
          />

          <View
            gap="none"
            padding={false}
            className="theme-specimen-summary"
            role="region"
            aria-label="Activity and map"
          >
            <Panel className="theme-specimen-pane" depth="2" gap="lg">
              <LineChart
                aria-label="Requests by day"
                data={requests}
                height={190}
                padding={false}
              />
              <Legend
                size="sm"
                items={[
                  { color: "chart-1", title: "Product" },
                  { color: "chart-2", title: "Design" },
                  { color: "chart-3", title: "Engineering" },
                  { color: "chart-4", title: "Support" },
                  { color: "chart-5", title: "Research" },
                  { color: "chart-6", title: "Operations" },
                  { color: "positive", title: "Growing" },
                  { color: "negative", title: "Declining" },
                ]}
              />
            </Panel>
            <ResizeRail
              orientation="horizontal"
              className="theme-specimen-rail"
            />

            <View className="theme-specimen-pane" padding={false}>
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
                  padding={false}
                >
                  <MapLocationDot accuracyRadius={18} />
                </View>
              </Canvas>
            </View>
          </View>
        </div>
      </View>
    </Panel>
  );
}
