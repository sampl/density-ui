import * as React from "react";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type ContextMenuItemEmphasis = DensityEmphasis;
export type ContextMenuItemPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type ContextMenuItemSize = DensitySize;
export type ContextMenuPopupLevel = DensityLevel;
export type ContextMenuPopupPresentation = Extract<DensityPresentation, "card">;
export type ContextMenuPadding = DensityPadding;

export type ContextMenuItem =
  | {
      type?: "item";
      id: string;
      label: React.ReactNode;
      disabled?: boolean;
      onClick?: () => void;
    }
  | {
      type: "separator";
      id: string;
    };

export type ContextMenuProps = React.ComponentPropsWithoutRef<
  typeof BaseContextMenu.Root
> & {
  trigger: React.ReactNode;
  items: ContextMenuItem[];
  renderItem?: (
    item: Extract<ContextMenuItem, { type?: "item" }>,
  ) => React.ReactNode;
  emphasis?: ContextMenuItemEmphasis;
  presentation?: ContextMenuItemPresentation;
  size?: ContextMenuItemSize;
  level?: ContextMenuPopupLevel;
  popupPresentation?: ContextMenuPopupPresentation;
  padding?: ContextMenuPadding;
};

export const ContextMenu = (props: ContextMenuProps) => {
  const {
    trigger,
    items,
    renderItem,
    emphasis: emphasis = "ghost",
    presentation: presentation = "button",
    size: size = "md",
    level: level = "3",
    popupPresentation: popupPresentation = "card",
    padding = "sm",
    ...rootProps
  } = props;

  return (
    <BaseContextMenu.Root {...rootProps}>
      <BaseContextMenu.Trigger>{trigger}</BaseContextMenu.Trigger>
      <BaseContextMenu.Portal>
        <BaseContextMenu.Positioner>
          <BaseContextMenu.Popup
            data-dn-level={level}
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
            style={{ padding: "var(--dn-size-control-pad)" }}
          >
            {items.map((item) => {
              if (item.type === "separator") {
                return <BaseContextMenu.Separator key={item.id} />;
              }

              return (
                <BaseContextMenu.Item
                  key={item.id}
                  disabled={item.disabled}
                  onClick={item.onClick}
                  data-dn-emphasis={emphasis}
                  data-dn-presentation={presentation}
                  data-dn-size={size}
                >
                  {renderItem ? renderItem(item) : item.label}
                </BaseContextMenu.Item>
              );
            })}
          </BaseContextMenu.Popup>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
};

ContextMenu.displayName = "ContextMenu";
