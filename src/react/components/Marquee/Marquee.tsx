import * as React from "react";
import type { DensityGap } from "../../../core/index";
import "./Marquee.css";

export type MarqueeProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  gap?: DensityGap;
  speed?: number;
};

export function Marquee({
  children,
  gap,
  speed = 40,
  className,
  style,
  tabIndex = 0,
  ...props
}: MarqueeProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [measurement, setMeasurement] = React.useState({ width: 0, copies: 0 });

  React.useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;
    const measure = () => {
      const width = content.getBoundingClientRect().width;
      const viewportWidth = viewport.getBoundingClientRect().width;
      // Extra copies cover the viewport even when one content sequence is short.
      const copies = width > 0 ? Math.ceil(viewportWidth / width) : 0;
      setMeasurement((previous) =>
        previous.width === width && previous.copies === copies
          ? previous
          : { width, copies },
      );
    };
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(measure);
    observer?.observe(viewport);
    observer?.observe(content);
    return () => observer?.disconnect();
  }, [children, gap]);

  const moving = Number.isFinite(speed) && speed > 0 && measurement.width > 0;
  const marqueeStyle = {
    ...style,
    "--dn-marquee-distance": `${-measurement.width}px`,
    "--dn-marquee-duration": moving ? `${measurement.width / speed}s` : "0s",
  } as React.CSSProperties;

  return (
    <div
      {...props}
      ref={viewportRef}
      tabIndex={tabIndex}
      className={["dn-base-ui-marquee", className].filter(Boolean).join(" ")}
      style={marqueeStyle}
      data-moving={moving}
    >
      <div className="dn-base-ui-marquee-track">
        <div
          className="dn-base-ui-marquee-content"
          data-dn-gap={gap}
          ref={contentRef}
        >
          {children}
        </div>
        {moving &&
          Array.from({ length: measurement.copies }, (_, index) => (
            <div
              className="dn-base-ui-marquee-content dn-base-ui-marquee-copy"
              data-dn-gap={gap}
              key={index}
              aria-hidden="true"
              ref={(element) => {
                // React 18 does not forward the boolean inert prop to the DOM.
                element?.setAttribute("inert", "");
              }}
            >
              {children}
            </div>
          ))}
      </div>
    </div>
  );
}

Marquee.displayName = "Marquee";
