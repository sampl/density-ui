import * as React from "react";
import { TextAnimation } from "../TextAnimation/TextAnimation";
import type { DensityPadding } from "density-css/contract";
import "./ChatMessage.css";

export type ChatMessageAuthor = "user" | "agent";
export type ChatMessageSize = "sm" | "md";

export type ChatMessageProps = React.HTMLAttributes<HTMLElement> & {
  animationKey?: React.Key;
  animate?: boolean;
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
};

const chatMessageAuthorStyles: Record<ChatMessageAuthor, React.CSSProperties> =
  {
    agent: {
      marginRight: "auto",
    },
    user: {
      width: "fit-content",
      marginLeft: "auto",
    },
  };

const userBubbleStyle: React.CSSProperties = {
  background: "var(--dn-color-depth-3)",
  padding: "var(--dn-size-padding)",
};

export const ChatMessage = React.forwardRef<HTMLElement, ChatMessageProps>(
  (props, ref) => {
    const {
      animationKey,
      animate: shouldAnimate = false,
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
        data-dn-size={size}
        style={{
          ...chatMessageBaseStyle,
          ...chatMessageAuthorStyles[author],
          ...style,
        }}
      >
        <div
          className="dn-base-ui-chat-message-bubble"
          data-dn-padding={author === "user" ? padding : undefined}
          style={author === "user" ? userBubbleStyle : undefined}
        >
          <div className="dn-base-ui-chat-message-content">
            {author === "agent" && typeof children === "string" ? (
              <TextAnimation
                animationKey={animationKey}
                animate={shouldAnimate}
                text={children}
              />
            ) : (
              children
            )}
          </div>
        </div>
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
