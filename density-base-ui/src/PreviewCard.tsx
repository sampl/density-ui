import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { DensityEmphasis, DensityLevel, DensityPresentation, DensitySize } from "density-css";
import React from "react";

export type PreviewCardTriggerEmphasis = DensityEmphasis;
export type PreviewCardTriggerPresentation = Extract<DensityPresentation, "button">;
export type PreviewCardTriggerSize = DensitySize;
export type PreviewCardPopupLevel = DensityLevel;
export type PreviewCardPopupPresentation = Extract<DensityPresentation, "card">;

export type PreviewCardTriggerProps = BasePreviewCard.Trigger.Props & {
  "density-emphasis"?: PreviewCardTriggerEmphasis;
  "density-presentation"?: PreviewCardTriggerPresentation;
  "density-size"?: PreviewCardTriggerSize;
};

export type PreviewCardPopupProps = BasePreviewCard.Popup.Props & {
  "density-level"?: PreviewCardPopupLevel;
  "density-presentation"?: PreviewCardPopupPresentation;
};

const PreviewCardTrigger = React.forwardRef<HTMLAnchorElement, PreviewCardTriggerProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BasePreviewCard.Trigger
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
      ref={ref}
    />
  );
});

PreviewCardTrigger.displayName = "PreviewCard.Trigger";

const PreviewCardPopup = React.forwardRef<HTMLDivElement, PreviewCardPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BasePreviewCard.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

PreviewCardPopup.displayName = "PreviewCard.Popup";

export const PreviewCard = {
  Root: BasePreviewCard.Root,
  Portal: BasePreviewCard.Portal,
  Trigger: PreviewCardTrigger,
  Positioner: BasePreviewCard.Positioner,
  Popup: PreviewCardPopup,
  Arrow: BasePreviewCard.Arrow,
  Backdrop: BasePreviewCard.Backdrop,
  Viewport: BasePreviewCard.Viewport,
  createHandle: BasePreviewCard.createHandle,
  Handle: BasePreviewCard.Handle,
};
