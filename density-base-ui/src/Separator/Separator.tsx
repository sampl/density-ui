import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { DensityPresentation } from "density-css/contract";
import * as React from "react";

export type SeparatorOrientation = "horizontal" | "vertical";
export type SeparatorPresentation = Extract<DensityPresentation, "separator">;

export type SeparatorProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseSeparator>,
  "orientation"
> & {
  orientation?: SeparatorOrientation;
  presentation?: SeparatorPresentation;
};

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    { orientation = "horizontal", presentation = "separator", ...props },
    ref,
  ) {
    return (
      <BaseSeparator
        ref={ref}
        data-dn-presentation={presentation}
        orientation={orientation}
        {...props}
      />
    );
  },
);

Separator.displayName = "Separator";
