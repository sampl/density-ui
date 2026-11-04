import * as React from "react";
import type { DensityColor, DensitySize } from "../../../core/index";
import "./Timeline.css";
import { Indicator } from "../Indicator/Indicator";

export type TimelineSize = DensitySize;
export type TimelineItemColor = DensityColor;

export type TimelineItem = {
  id: string;
  title: React.ReactNode;
  color?: TimelineItemColor;
  detail?: React.ReactNode;
  meta?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

export type TimelineProps = React.OlHTMLAttributes<HTMLOListElement> & {
  items: TimelineItem[];
  size?: TimelineSize;
  showHairline?: boolean;
};

export const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
  function Timeline(
    { className, items, showHairline = false, size, ...timelineProps },
    ref,
  ) {
    const timelineClassName = [
      "dn-base-ui-timeline",
      showHairline && "dn-base-ui-timeline--show-hairline",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <ol
        ref={ref}
        className={timelineClassName}
        data-dn-size={size}
        {...timelineProps}
      >
        {items.map((item) => (
          <li
            key={item.id}
            className="dn-base-ui-timeline-item"
            data-dn-color={item.color}
            data-dn-radius={item.color == null ? undefined : "sm"}
          >
            <>
              <span className="dn-base-ui-timeline-marker" aria-hidden="true">
                {item.childrenStart ?? (
                  <Indicator color={item.color} size={size} />
                )}
              </span>
              <span className="dn-base-ui-timeline-content">
                <span className="dn-base-ui-timeline-title-row">
                  <span
                    className="dn-base-ui-timeline-title"
                    data-dn-size={size}
                  >
                    {item.title}
                  </span>
                  {item.meta != null ? (
                    <span
                      className="dn-base-ui-timeline-meta"
                      data-dn-emphasis="secondary"
                      data-dn-size="xs"
                    >
                      {item.meta}
                    </span>
                  ) : null}
                </span>
                {item.detail != null ? (
                  <span
                    className="dn-base-ui-timeline-detail"
                    data-dn-emphasis="secondary"
                    data-dn-size="xs"
                  >
                    {item.detail}
                  </span>
                ) : null}
              </span>
              {item.childrenEnd != null ? (
                <span className="dn-base-ui-timeline-end">
                  {item.childrenEnd}
                </span>
              ) : null}
            </>
          </li>
        ))}
      </ol>
    );
  },
);

Timeline.displayName = "Timeline";
