import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootProps as BaseAccordionRootProps } from "@base-ui/react/accordion";
import type { DensityDepth, DensityPadding, DensitySize } from "density-css/contract";
import "./Accordion.css";
import { ListItem } from "./ListItem";
import { Panel } from "./Panel";

export type AccordionHeaderDepth = DensityDepth;
export type AccordionPanelDepth = DensityDepth;
export type AccordionPanelPadding = DensityPadding;
export type AccordionTriggerSize = DensitySize;

export type AccordionItem = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  panelPadding?: AccordionPanelPadding;
  disabled?: boolean;
};

export type AccordionProps = Omit<BaseAccordionRootProps, "children"> & {
  items: AccordionItem[];
  renderTrigger?: (item: AccordionItem) => React.ReactNode;
  renderContent?: (item: AccordionItem) => React.ReactNode;
  headerDepth?: AccordionHeaderDepth;
  panelDepth?: AccordionPanelDepth;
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
    headerDepth = "1",
    panelDepth = "2",
    size,
    className,
    ...rootProps
  } = props;

  return (
    <BaseAccordion.Root
      ref={ref}
      className={(state) =>
        [
          "dn-base-ui-accordion",
          typeof className === "function" ? className(state) : className,
        ]
          .filter(Boolean)
          .join(" ")
      }
      {...rootProps}
    >
      {items.map((item) => (
        <BaseAccordion.Item
          key={item.id}
          value={item.id}
          disabled={item.disabled}
          className="dn-base-ui-accordion-item"
        >
          <BaseAccordion.Header>
            <ListItem
              as={BaseAccordion.Trigger}
              className="dn-base-ui-accordion-header"
              data-dn-depth={headerDepth}
              data-dn-border=""
              title={renderTrigger ? renderTrigger(item) : item.label}
              childrenStart={item.childrenStart}
              childrenEnd={item.childrenEnd}
              size={size}
            />
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="dn-base-ui-accordion-panel">
            <Panel
              depth={panelDepth}
              padding={item.panelPadding ?? "sm"}
              border
            >
              {renderContent ? renderContent(item) : item.content}
            </Panel>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
});

Accordion.displayName = "Accordion";
