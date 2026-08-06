import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { DensityEmphasis, DensityLevel, DensityPresentation, DensitySize } from "density-css";
import React from "react";

export type DrawerButtonEmphasis = DensityEmphasis;
export type DrawerButtonPresentation = Extract<DensityPresentation, "button">;
export type DrawerButtonSize = DensitySize;
export type DrawerPopupLevel = DensityLevel;
export type DrawerPopupPresentation = Extract<DensityPresentation, "card">;

export type DrawerTriggerProps = BaseDrawer.Trigger.Props & {
  "density-emphasis"?: DrawerButtonEmphasis;
  "density-presentation"?: DrawerButtonPresentation;
  "density-size"?: DrawerButtonSize;
};

export type DrawerCloseProps = BaseDrawer.Close.Props & {
  "density-emphasis"?: DrawerButtonEmphasis;
  "density-presentation"?: DrawerButtonPresentation;
  "density-size"?: DrawerButtonSize;
};

export type DrawerPopupProps = BaseDrawer.Popup.Props & {
  "density-level"?: DrawerPopupLevel;
  "density-presentation"?: DrawerPopupPresentation;
};

const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseDrawer.Trigger
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
      ref={ref}
    />
  );
});

DrawerTrigger.displayName = "Drawer.Trigger";

const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...closeProps
  } = props;

  return (
    <BaseDrawer.Close
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...closeProps}
      ref={ref}
    />
  );
});

DrawerClose.displayName = "Drawer.Close";

const DrawerPopup = React.forwardRef<HTMLDivElement, DrawerPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BaseDrawer.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

DrawerPopup.displayName = "Drawer.Popup";

export const Drawer = {
  Root: BaseDrawer.Root,
  Provider: BaseDrawer.Provider,
  Indent: BaseDrawer.Indent,
  IndentBackground: BaseDrawer.IndentBackground,
  Trigger: DrawerTrigger,
  Portal: BaseDrawer.Portal,
  Popup: DrawerPopup,
  SwipeArea: BaseDrawer.SwipeArea,
  Content: BaseDrawer.Content,
  Backdrop: BaseDrawer.Backdrop,
  Viewport: BaseDrawer.Viewport,
  Title: BaseDrawer.Title,
  Description: BaseDrawer.Description,
  Close: DrawerClose,
  VirtualKeyboardProvider: BaseDrawer.VirtualKeyboardProvider,
};
