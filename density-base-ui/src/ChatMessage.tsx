import * as React from "react";

export type ChatMessageAuthor = "user" | "agent";

export type ChatMessageProps = React.HTMLAttributes<HTMLElement> & {
  author: ChatMessageAuthor;
};

const chatMessageBaseStyle: React.CSSProperties = {
  display: "block",
  boxSizing: "border-box",
  maxWidth: "34rem",
  color: "var(--dn-color-text)",
  lineHeight: 1.45,
};

const chatMessageAuthorStyles: Record<ChatMessageAuthor, React.CSSProperties> = {
  agent: {
    marginRight: "auto",
  },
  user: {
    width: "fit-content",
    marginLeft: "auto",
    padding: "0.75rem",
    background: "var(--dn-color-level-3)",
  },
};

export const ChatMessage = React.forwardRef<HTMLElement, ChatMessageProps>(
  (props, ref) => {
    const { author, style, ...messageProps } = props;

    return (
      <article
        ref={ref}
        {...messageProps}
        data-dn-author={author}
        style={{
          ...chatMessageBaseStyle,
          ...chatMessageAuthorStyles[author],
          ...style,
        }}
      />
    );
  },
);

ChatMessage.displayName = "ChatMessage";
