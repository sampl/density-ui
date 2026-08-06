import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type {
  AccordionHeaderProps as BaseAccordionHeaderProps,
  AccordionItemProps as BaseAccordionItemProps,
  AccordionPanelProps as BaseAccordionPanelProps,
  AccordionRootProps as BaseAccordionRootProps,
  AccordionTriggerProps as BaseAccordionTriggerProps,
} from "@base-ui/react/accordion";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type AccordionRootProps = BaseAccordionRootProps;
export type AccordionItemProps = BaseAccordionItemProps;
export type AccordionHeaderProps = BaseAccordionHeaderProps;
export type AccordionPanelProps = BaseAccordionPanelProps;
export type AccordionTriggerEmphasis = DensityEmphasis;
export type AccordionTriggerPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type AccordionTriggerSize = DensitySize;
export type AccordionTriggerProps = BaseAccordionTriggerProps & {
  "density-emphasis"?: AccordionTriggerEmphasis;
  "density-presentation"?: AccordionTriggerPresentation;
  "density-size"?: AccordionTriggerSize;
};

const AccordionRoot = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Root>,
  AccordionRootProps
>((props, ref) => {
  return <BaseAccordion.Root ref={ref} {...props} />;
});

const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Item>,
  AccordionItemProps
>((props, ref) => {
  return <BaseAccordion.Item ref={ref} {...props} />;
});

const AccordionHeader = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Header>,
  AccordionHeaderProps
>((props, ref) => {
  return <BaseAccordion.Header ref={ref} {...props} />;
});

const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Trigger>,
  AccordionTriggerProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseAccordion.Trigger
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
    />
  );
});

const AccordionPanel = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Panel>,
  AccordionPanelProps
>((props, ref) => {
  return <BaseAccordion.Panel ref={ref} {...props} />;
});

AccordionRoot.displayName = "Accordion.Root";
AccordionItem.displayName = "Accordion.Item";
AccordionHeader.displayName = "Accordion.Header";
AccordionTrigger.displayName = "Accordion.Trigger";
AccordionPanel.displayName = "Accordion.Panel";

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Header: AccordionHeader,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
};
