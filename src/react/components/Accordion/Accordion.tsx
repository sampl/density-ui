import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootProps as BaseAccordionRootProps } from "@base-ui/react/accordion";
import type {
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./Accordion.css";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { View } from "../View/View";

export type AccordionHeaderDepth = DensityDepth;
export type AccordionPadding = DensityPadding;
export type AccordionPanelDepth = DensityDepth;
export type AccordionTriggerSize = DensitySize;
export type AccordionChevronPosition = "start" | "end" | "none";

export type AccordionItem = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  headerActions?: React.ReactNode;
  chevronPosition?: AccordionChevronPosition;
  depth?: AccordionHeaderDepth;
  padding?: AccordionPadding;
  scroll?: boolean;
  disabled?: boolean;
};

export type AccordionProps = Omit<BaseAccordionRootProps, "children"> & {
  items: AccordionItem[];
  headerDepth?: AccordionHeaderDepth;
  panelDepth?: AccordionPanelDepth;
  padding?: AccordionPadding;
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
    headerDepth = 0,
    panelDepth = -1,
    padding = "md",
    border = true,
    fill = false,
    size,
    className,
    ...rootProps
  } = props;

  return (
    <BaseAccordion.Root
      ref={ref}
      data-dn-size={size}
      data-dn-padding={padding}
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
            data-dn-padding={item.padding ?? padding}
            className={[
              "dn-base-ui-accordion-item",
              item.scroll ? "dn-base-ui-accordion-item--scroll" : null,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div
              className="dn-base-ui-accordion-header-row"
              data-dn-border={border ? "border" : "none"}
              data-dn-depth={item.depth ?? headerDepth}
            >
              <BaseAccordion.Header>
                <BaseAccordion.Trigger
                  className="dn-base-ui-accordion-header"
                  data-dn-padding={item.padding ?? padding}
                  data-dn-depth={item.depth ?? headerDepth}
                  data-dn-border="none"
                  data-dn-clickable=""
                  data-dn-appearance="ghost"
                  data-dn-emphasis="primary"
                  data-dn-radius="none"
                >
                  {chevronPosition === "start" || item.childrenStart != null ? (
                    <span className="dn-base-ui-accordion-header-start">
                      {chevronPosition === "start" ? chevron : null}
                      {item.childrenStart}
                    </span>
                  ) : null}
                  <span className="dn-base-ui-accordion-header-content">
                    <span className="dn-base-ui-accordion-header-title">
                      {item.label}
                    </span>
                  </span>
                  {chevronPosition === "end" || item.childrenEnd != null ? (
                    <span className="dn-base-ui-accordion-header-end">
                      {item.childrenEnd}
                      {chevronPosition === "end" ? chevron : null}
                    </span>
                  ) : null}
                </BaseAccordion.Trigger>
              </BaseAccordion.Header>
              {item.headerActions != null ? (
                <div className="dn-base-ui-accordion-header-actions">
                  {item.headerActions}
                </div>
              ) : null}
            </div>
            <BaseAccordion.Panel
              className="dn-base-ui-accordion-panel"
              data-dn-border={border ? "border" : "none"}
            >
              <View
                depth={panelDepth}
                padding={item.padding ?? padding}
                scroll={item.scroll}
                border="none"
              >
                {item.content}
              </View>
            </BaseAccordion.Panel>
          </BaseAccordion.Item>
        );
      })}
    </BaseAccordion.Root>
  );
});

Accordion.displayName = "Accordion";
