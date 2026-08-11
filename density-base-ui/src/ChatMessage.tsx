import * as React from "react";
import type { DensityPadding } from "density-css/contract";

export type ChatMessageAuthor = "user" | "agent";
export type ChatMessageSize = "sm" | "md";

export type ChatMessageProps = React.HTMLAttributes<HTMLElement> & {
  author: ChatMessageAuthor;
  padding?: DensityPadding;
  size?: ChatMessageSize;
};

const chatMessageBaseStyle: React.CSSProperties = {
  display: "block",
  boxSizing: "border-box",
  maxWidth: "34rem",
  color: "var(--dn-color-text)",
  lineHeight: 1.45,
};

const chatMessageAuthorStyles: Record<ChatMessageAuthor, React.CSSProperties> =
  {
    agent: {
      marginRight: "auto",
    },
    user: {
      width: "fit-content",
      marginLeft: "auto",
      background: "var(--dn-color-level-3)",
    },
  };

const chatMessageSizeStyles: Record<ChatMessageSize, React.CSSProperties> = {
  sm: {
    maxWidth: "26rem",
    fontSize: "var(--dn-size-xs-font)",
    lineHeight: 1.4,
  },
  md: {},
};

export const ChatMessage = React.forwardRef<HTMLElement, ChatMessageProps>(
  (props, ref) => {
    const {
      author,
      padding = "md",
      size = "md",
      style,
      ...messageProps
    } = props;

    return (
      <article
        ref={ref}
        {...messageProps}
        data-dn-author={author}
        data-dn-padding={author === "user" ? padding : undefined}
        data-dn-size={size}
        style={{
          ...chatMessageBaseStyle,
          ...chatMessageAuthorStyles[author],
          ...chatMessageSizeStyles[size],
          ...(author === "user"
            ? { padding: "var(--dn-size-control-pad)" }
            : null),
          ...style,
        }}
      />
    );
  },
);

ChatMessage.displayName = "ChatMessage";
