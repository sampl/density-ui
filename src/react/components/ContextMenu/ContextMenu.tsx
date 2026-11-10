import * as React from "react";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type {
  DensityColor,
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import { ListItem } from "../ListItem/ListItem";
import "./ContextMenu.css";
import "../../shared/overlayMotion.css";

export type ContextMenuItemSize = DensitySize;
export type ContextMenuItemColor = DensityColor;
export type ContextMenuPopupDepth = DensityDepth;
export type ContextMenuPadding = DensityPadding;

export type ContextMenuItem =
  | {
      type?: "item";
      id: string;
      label: React.ReactNode;
      childrenStart?: React.ReactNode;
      childrenEnd?: React.ReactNode;
      color?: ContextMenuItemColor;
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
  trigger: React.ReactElement;
  items: ContextMenuItem[];
  size?: ContextMenuItemSize;
  depth?: ContextMenuPopupDepth;
  padding?: ContextMenuPadding;
};

export const ContextMenu = (props: ContextMenuProps) => {
  const {
    trigger,
    items,
    size,
    depth = 0,
    padding = true,
    ...rootProps
  } = props;

  return (
    <BaseContextMenu.Root {...rootProps}>
      <BaseContextMenu.Trigger render={trigger} />
      <BaseContextMenu.Portal>
        <BaseContextMenu.Positioner>
          <BaseContextMenu.Popup
            className="dn-base-ui-context-menu-popup dn-overlay-motion dn-overlay-motion-anchored"
            data-dn-depth={depth}
            data-dn-padding={padding ? undefined : "false"}
            data-dn-size={size}
            data-dn-radius="sm"
            data-dn-shadow="md"
          >
            {items.map((item) => {
              if (item.type === "separator") {
                return (
                  <BaseContextMenu.Separator
                    key={item.id}
                    className="dn-base-ui-context-menu-separator"
                  />
                );
              }

              return (
                <ListItem
                  as={BaseContextMenu.Item}
                  key={item.id}
                  className="dn-base-ui-context-menu-item"
                  title={item.label}
                  childrenStart={item.childrenStart}
                  childrenEnd={item.childrenEnd}
                  disabled={item.disabled}
                  onClick={item.onClick}
                  size={size}
                  data-dn-color={item.color}
                  data-dn-clickable="semantic-ghost"
                  // Menu-item emphasis stays fixed until the public menu API needs hierarchy choices.
                  data-dn-emphasis="primary"
                />
              );
            })}
          </BaseContextMenu.Popup>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
};

ContextMenu.displayName = "ContextMenu";
