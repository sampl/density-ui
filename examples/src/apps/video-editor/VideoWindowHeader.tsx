import { Breadcrumb, Button, Text, View } from "density-ui/react";
import {
  CircleHelp,
  House,
  PanelRight,
  Redo2,
  Undo2,
  type LucideIcon,
} from "lucide-react";

type WindowAction = { label: string; icon: LucideIcon };

const leadingActions: WindowAction[] = [
  { label: "Home", icon: House },
  { label: "Undo", icon: Undo2 },
  { label: "Redo", icon: Redo2 },
];

const trailingActions: WindowAction[] = [
  { label: "Help", icon: CircleHelp },
  { label: "Sidebar", icon: PanelRight },
];

function WindowActions({ actions }: { actions: WindowAction[] }) {
  return (
    <View width="auto" orientation="horizontal" align="center" gap="none">
      {actions.map(({ label, icon: Icon }) => (
        <Button
          key={label}
          type="button"
          square
          size="sm"
          appearance="ghost"
          emphasis="tertiary"
          aria-label={label}
          title={label}
        >
          <Icon aria-hidden="true" size={16} />
        </Button>
      ))}
    </View>
  );
}

export function VideoWindowHeader() {
  return (
    <View
      role="group"
      aria-label="Window toolbar"
      className="video-editor-window-toolbar"
      orientation="horizontal"
      align="center"
      justify="between"
      gap="none"
    >
      <WindowActions actions={leadingActions} />
      <View className="video-editor-window-project" width="auto" gap="none">
        <Breadcrumb
          aria-label="Project breadcrumb"
          size="sm"
          separator="slash"
          items={[
            {
              content: (
                <Button appearance="ghost" emphasis="tertiary" size="sm">
                  <Text className="video-editor-project-name" size="sm">
                    All projects
                  </Text>
                </Button>
              ),
            },
            {
              content: (
                <Button
                  appearance="ghost"
                  emphasis="secondary"
                  size="sm"
                  aria-current="page"
                  showChevron
                >
                  <Text className="video-editor-project-name" size="sm">
                    Iceland road trip
                  </Text>
                </Button>
              ),
            },
          ]}
        />
      </View>
      <WindowActions actions={trailingActions} />
    </View>
  );
}
