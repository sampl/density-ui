import * as React from "react";
import { Text } from "density-ui/react";

export const ContextMenuExampleTarget = React.forwardRef<
  HTMLDivElement,
  Omit<React.ComponentPropsWithoutRef<"div">, "title">
>(function ContextMenuExampleTarget(props, ref) {
  return (
    <Text
      as="div"
      {...props}
      ref={ref}
      data-dn-depth="-1"
      emphasis="secondary"
      size="sm"
      style={{
        borderRadius: "4px",
        display: "inline-flex",
        justifyContent: "center",
        minWidth: "180px",
        padding: "18px",
        ...props.style,
      }}
    >
      Right-click me!
    </Text>
  );
});

ContextMenuExampleTarget.displayName = "ContextMenuExampleTarget";
