import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type { DensityEmphasis, DensityLevel, DensityPresentation, DensitySize } from "density-css";
import React from "react";

export type ContextMenuItemEmphasis = DensityEmphasis;
export type ContextMenuItemPresentation = Extract<DensityPresentation, "button">;
export type ContextMenuItemSize = DensitySize;
export type ContextMenuPopupLevel = DensityLevel;
export type ContextMenuPopupPresentation = Extract<DensityPresentation, "card">;

export type ContextMenuPopupProps = BaseContextMenu.Popup.Props & {
  "density-level"?: ContextMenuPopupLevel;
  "density-presentation"?: ContextMenuPopupPresentation;
};

export type ContextMenuItemProps = BaseContextMenu.Item.Props & {
  "density-emphasis"?: ContextMenuItemEmphasis;
  "density-presentation"?: ContextMenuItemPresentation;
  "density-size"?: ContextMenuItemSize;
};

export type ContextMenuSubmenuTriggerProps = BaseContextMenu.SubmenuTrigger.Props & {
  "density-emphasis"?: ContextMenuItemEmphasis;
  "density-presentation"?: ContextMenuItemPresentation;
  "density-size"?: ContextMenuItemSize;
};

const ContextMenuPopup = React.forwardRef<HTMLDivElement, ContextMenuPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BaseContextMenu.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

ContextMenuPopup.displayName = "ContextMenu.Popup";

const ContextMenuItem = React.forwardRef<HTMLDivElement, ContextMenuItemProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...itemProps
  } = props;

  return (
    <BaseContextMenu.Item
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...itemProps}
      ref={ref}
    />
  );
});

ContextMenuItem.displayName = "ContextMenu.Item";

const ContextMenuSubmenuTrigger = React.forwardRef<HTMLDivElement, ContextMenuSubmenuTriggerProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseContextMenu.SubmenuTrigger
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
      ref={ref}
    />
  );
});

ContextMenuSubmenuTrigger.displayName = "ContextMenu.SubmenuTrigger";

export const ContextMenu = {
  Root: BaseContextMenu.Root,
  Trigger: BaseContextMenu.Trigger,
  Backdrop: BaseContextMenu.Backdrop,
  Portal: BaseContextMenu.Portal,
  Positioner: BaseContextMenu.Positioner,
  Popup: ContextMenuPopup,
  Arrow: BaseContextMenu.Arrow,
  Group: BaseContextMenu.Group,
  GroupLabel: BaseContextMenu.GroupLabel,
  Item: ContextMenuItem,
  LinkItem: BaseContextMenu.LinkItem,
  CheckboxItem: BaseContextMenu.CheckboxItem,
  CheckboxItemIndicator: BaseContextMenu.CheckboxItemIndicator,
  RadioGroup: BaseContextMenu.RadioGroup,
  RadioItem: BaseContextMenu.RadioItem,
  RadioItemIndicator: BaseContextMenu.RadioItemIndicator,
  Separator: BaseContextMenu.Separator,
  SubmenuRoot: BaseContextMenu.SubmenuRoot,
  SubmenuTrigger: ContextMenuSubmenuTrigger,
};
