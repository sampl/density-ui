import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootProps as BaseAccordionRootProps } from "@base-ui/react/accordion";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { ListItem } from "./ListItem";
import { Panel } from "./Panel";

export type AccordionTriggerEmphasis = DensityEmphasis;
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
  emphasis?: AccordionTriggerEmphasis;
  size?: AccordionTriggerSize;
};

export const Accordion = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Root>,
  AccordionProps
>((props, ref) => {
  const {
    items,
    renderTrigger,
    renderContent,
    size: size = "md",
    ...rootProps
  } = props;
  delete rootProps.emphasis;

  return (
    <BaseAccordion.Root ref={ref} {...rootProps}>
      {items.map((item) => (
        <BaseAccordion.Item
          key={item.id}
          value={item.id}
          disabled={item.disabled}
        >
          <BaseAccordion.Header>
            <ListItem
              as={BaseAccordion.Trigger}
              title={renderTrigger ? renderTrigger(item) : item.label}
              size={size}
            />
          </BaseAccordion.Header>
          <BaseAccordion.Panel>
            <Panel padding="md" border={false}>
              {renderContent ? renderContent(item) : item.content}
            </Panel>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
});

Accordion.displayName = "Accordion";
