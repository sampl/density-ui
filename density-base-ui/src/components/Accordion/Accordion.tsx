import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootProps as BaseAccordionRootProps } from "@base-ui/react/accordion";
import type {
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import "./Accordion.css";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { ListItem } from "../ListItem/ListItem";
import { Panel } from "../Panel/Panel";

export type AccordionHeaderDepth = DensityDepth;
export type AccordionHeaderPadding = DensityPadding;
export type AccordionPanelDepth = DensityDepth;
export type AccordionPanelPadding = DensityPadding;
export type AccordionTriggerSize = DensitySize;
export type AccordionChevronPosition = "start" | "end" | "none";

export type AccordionItem = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  chevronPosition?: AccordionChevronPosition;
  depth?: AccordionHeaderDepth;
  panelPadding?: AccordionPanelPadding;
  scroll?: boolean;
  disabled?: boolean;
};

export type AccordionProps = Omit<BaseAccordionRootProps, "children"> & {
  items: AccordionItem[];
  headerDepth?: AccordionHeaderDepth;
  headerPadding?: AccordionHeaderPadding;
  panelDepth?: AccordionPanelDepth;
  panelPadding?: AccordionPanelPadding;
  border?: boolean;
  fill?: boolean;
  size?: AccordionTriggerSize;
};

export const Accordion = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Root>,
  AccordionProps
>((props, ref) => {
  const {
    items,
    headerDepth = "1",
    headerPadding = "3xl",
    panelDepth = "2",
    panelPadding = "sm",
    border = true,
    fill = false,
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
          fill ? "dn-base-ui-accordion--fill" : null,
          typeof className === "function" ? className(state) : className,
        ]
          .filter(Boolean)
          .join(" ")
      }
      {...rootProps}
    >
      {items.map((item) => {
        const chevronPosition = item.chevronPosition ?? "none";
        const chevron =
          chevronPosition === "none" ? null : (
            <ChevronRight
              className={`dn-base-ui-accordion-chevron-icon dn-base-ui-accordion-chevron-icon--${chevronPosition}`}
            />
          );

        return (
          <BaseAccordion.Item
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className={[
              "dn-base-ui-accordion-item",
              item.scroll ? "dn-base-ui-accordion-item--scroll" : null,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <BaseAccordion.Header>
              <ListItem
                as={BaseAccordion.Trigger}
                className="dn-base-ui-accordion-header"
                data-dn-depth={item.depth ?? headerDepth}
                padding={headerPadding}
                data-dn-border={border ? "border" : "none"}
                data-dn-radius="none"
                title={item.label}
                childrenStart={
                  <>
                    {chevronPosition === "start" ? chevron : null}
                    {item.childrenStart}
                  </>
                }
                childrenEnd={
                  <span className="dn-base-ui-accordion-header-end">
                    {item.childrenEnd}
                    {chevronPosition === "end" ? chevron : null}
                  </span>
                }
                size={size}
              />
            </BaseAccordion.Header>
            <BaseAccordion.Panel
              className="dn-base-ui-accordion-panel"
              data-dn-border={border ? "border" : "none"}
            >
              <Panel
                depth={panelDepth}
                padding={item.panelPadding ?? panelPadding}
                scroll={item.scroll}
                border="none"
                size={size}
              >
                {item.content}
              </Panel>
            </BaseAccordion.Panel>
          </BaseAccordion.Item>
        );
      })}
    </BaseAccordion.Root>
  );
});

Accordion.displayName = "Accordion";
