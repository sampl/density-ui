import * as React from "react";
import type { DensityPadding } from "density-css/contract";
import "./ChatMessage.css";

export type ChatMessageAuthor = "user" | "agent";
export type ChatMessageSize = "sm" | "md";

export type ChatMessageProps = React.HTMLAttributes<HTMLElement> & {
  author: ChatMessageAuthor;
  padding?: DensityPadding;
  size?: ChatMessageSize;
  time?: React.ReactNode;
  actions?: React.ReactNode;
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
      background: "var(--dn-color-depth-3)",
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
      size,
      time,
      actions,
      style,
      children,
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
          ...(size == null ? null : chatMessageSizeStyles[size]),
          ...(author === "user"
            ? { padding: "var(--dn-size-control-pad)" }
            : null),
          ...style,
        }}
      >
        <div className="dn-base-ui-chat-message-content">{children}</div>
        {time != null || actions != null ? (
          <footer className="dn-base-ui-chat-message-footer">
            {time != null ? (
              <time className="dn-base-ui-chat-message-time">{time}</time>
            ) : null}
            {actions != null ? (
              <div className="dn-base-ui-chat-message-actions">{actions}</div>
            ) : null}
          </footer>
        ) : null}
      </article>
    );
  },
);

ChatMessage.displayName = "ChatMessage";
