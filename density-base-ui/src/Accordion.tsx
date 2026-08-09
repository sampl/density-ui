import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootProps as BaseAccordionRootProps } from "@base-ui/react/accordion";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type AccordionTriggerEmphasis = DensityEmphasis;
export type AccordionTriggerPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type AccordionTriggerSize = DensitySize;

export type AccordionItem = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
};

export type AccordionProps = Omit<BaseAccordionRootProps, "children"> & {
  items: AccordionItem[];
  renderTrigger?: (item: AccordionItem) => React.ReactNode;
  renderContent?: (item: AccordionItem) => React.ReactNode;
  "density-emphasis"?: AccordionTriggerEmphasis;
  "density-presentation"?: AccordionTriggerPresentation;
  "density-size"?: AccordionTriggerSize;
};

export const Accordion = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Root>,
  AccordionProps
>((props, ref) => {
  const {
    items,
    renderTrigger,
    renderContent,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseAccordion.Root ref={ref} {...rootProps}>
      {items.map((item) => (
        <BaseAccordion.Item
          key={item.id}
          value={item.id}
          disabled={item.disabled}
        >
          <BaseAccordion.Header>
            <BaseAccordion.Trigger
              data-dn-emphasis={emphasis}
              data-dn-presentation={presentation}
              data-dn-size={size}
            >
              {renderTrigger ? renderTrigger(item) : item.label}
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel>
            {renderContent ? renderContent(item) : item.content}
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
});

Accordion.displayName = "Accordion";
