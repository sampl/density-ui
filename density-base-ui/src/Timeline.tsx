import * as React from "react";
import type { DensitySize } from "density-css/contract";
import "./Timeline.css";

export type TimelineSize = DensitySize;

export type TimelineItem = {
  id: string;
  title: React.ReactNode;
  detail?: React.ReactNode;
  meta?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

export type TimelineProps = React.OlHTMLAttributes<HTMLOListElement> & {
  items: TimelineItem[];
  renderItem?: (item: TimelineItem) => React.ReactNode;
  size?: TimelineSize;
};

export const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
  function Timeline(
    { className, items, renderItem, size, ...timelineProps },
    ref,
  ) {
    const timelineClassName = className
      ? `dn-base-ui-timeline ${className}`
      : "dn-base-ui-timeline";

    return (
      <ol
        ref={ref}
        className={timelineClassName}
        data-dn-size={size}
        {...timelineProps}
      >
        {items.map((item) => (
          <li key={item.id} className="dn-base-ui-timeline-item">
            {renderItem ? (
              renderItem(item)
            ) : (
              <>
                {item.childrenStart != null ? (
                  <span
                    className="dn-base-ui-timeline-marker"
                    aria-hidden="true"
                  >
                    {item.childrenStart}
                  </span>
                ) : (
                  <span
                    className="dn-base-ui-timeline-marker"
                    aria-hidden="true"
                  />
                )}
                <span className="dn-base-ui-timeline-content">
                  <span className="dn-base-ui-timeline-title-row">
                    <span
                      className="dn-base-ui-timeline-title"
                      data-dn-presentation="label"
                      data-dn-size={size}
                    >
                      {item.title}
                    </span>
                    {item.meta != null ? (
                      <span
                        className="dn-base-ui-timeline-meta"
                        data-dn-emphasis="secondary"
                        data-dn-presentation="label"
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
                      data-dn-presentation="label"
                      data-dn-size="xs"
                    >
                      {item.detail}
                    </span>
                  ) : null}
                </span>
                {item.childrenEnd != null ? (
                  <span>{item.childrenEnd}</span>
                ) : null}
              </>
            )}
          </li>
        ))}
      </ol>
    );
  },
);

Timeline.displayName = "Timeline";
