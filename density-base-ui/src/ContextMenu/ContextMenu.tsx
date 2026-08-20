import * as React from "react";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type {
  DensityEmphasis,
  DensityDepth,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { ListItem } from "../ListItem/ListItem";
import "./ContextMenu.css";

export type ContextMenuItemEmphasis = DensityEmphasis;
export type ContextMenuItemPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type ContextMenuItemSize = DensitySize;
export type ContextMenuPopupDepth = DensityDepth;
export type ContextMenuPopupPresentation = Extract<
  DensityPresentation,
  "overlay"
>;
export type ContextMenuPadding = DensityPadding;

export type ContextMenuItem =
  | {
      type?: "item";
      id: string;
      label: React.ReactNode;
      disabled?: boolean;
      destructive?: boolean;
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
  emphasis?: ContextMenuItemEmphasis;
  presentation?: ContextMenuItemPresentation;
  size?: ContextMenuItemSize;
  depth?: ContextMenuPopupDepth;
  popupPresentation?: ContextMenuPopupPresentation;
  padding?: ContextMenuPadding;
};

export const ContextMenu = (props: ContextMenuProps) => {
  const {
    trigger,
    items,
    emphasis,
    presentation: presentation = "button",
    size,
    depth = "1",
    popupPresentation: popupPresentation = "overlay",
    padding = "sm",
    ...rootProps
  } = props;

  return (
    <BaseContextMenu.Root {...rootProps}>
      <BaseContextMenu.Trigger render={trigger} />
      <BaseContextMenu.Portal>
        <BaseContextMenu.Positioner>
          <BaseContextMenu.Popup
            className="dn-base-ui-context-menu-popup"
            data-dn-depth={depth}
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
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
                  disabled={item.disabled}
                  onClick={item.onClick}
                  data-dn-emphasis={emphasis}
                  data-dn-presentation={presentation}
                  size={size}
                  data-dn-destructive={item.destructive ? "" : undefined}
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
