import * as React from "react";

export type ChatMessageAuthor = "user" | "agent";
export type ChatMessageSize = "sm" | "md";

export type ChatMessageProps = React.HTMLAttributes<HTMLElement> & {
  author: ChatMessageAuthor;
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
      padding:
        "calc(var(--dn-size-control-gap) * 1.25) calc(var(--dn-size-control-gap) * 1.5)",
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

const chatMessageUserSizeStyles: Record<ChatMessageSize, React.CSSProperties> =
  {
    sm: {
      padding:
        "var(--dn-size-control-gap) calc(var(--dn-size-control-gap) * 1.25)",
    },
    md: {},
  };

export const ChatMessage = React.forwardRef<HTMLElement, ChatMessageProps>(
  (props, ref) => {
    const { author, size = "md", style, ...messageProps } = props;

    return (
      <article
        ref={ref}
        {...messageProps}
        data-dn-author={author}
        data-dn-size={size}
        style={{
          ...chatMessageBaseStyle,
          ...chatMessageAuthorStyles[author],
          ...chatMessageSizeStyles[size],
          ...(author === "user" ? chatMessageUserSizeStyles[size] : null),
          ...style,
        }}
      />
    );
  },
);

ChatMessage.displayName = "ChatMessage";
