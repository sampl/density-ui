import * as React from "react";
import type { DensityDepth } from "density-css/contract";

import "./Fade.css";

export type FadeDirection =
  "fade-out-top" | "fade-out-right" | "fade-out-bottom" | "fade-out-left";

export type FadeStyle = React.CSSProperties & {
  "--dn-fade-size"?: string;
};

export type FadeProps = Omit<React.HTMLAttributes<HTMLDivElement>, "style"> & {
  direction?: FadeDirection;
  depth?: DensityDepth;
  style?: FadeStyle;
};

export const Fade = React.forwardRef<HTMLDivElement, FadeProps>(function Fade(
  {
    children,
    className,
    direction = "fade-out-bottom",
    depth: densityDepth = "1",
    style,
    ...fadeProps
  },
  ref,
) {
  const fadeStyle: FadeStyle & { "--dn-fade-color": string } = {
    "--dn-fade-color": `var(--dn-color-depth-${densityDepth})`,
    ...style,
  };

  return (
    <div
      ref={ref}
      className={["dn-base-ui-fade", className].filter(Boolean).join(" ")}
      data-dn-fade-direction={direction}
      style={fadeStyle}
      {...fadeProps}
    >
      <div className="dn-base-ui-fade-gradient" />
      {children ? (
        <div className="dn-base-ui-fade-content">{children}</div>
      ) : null}
    </div>
  );
});
