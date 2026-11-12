import * as React from "react";
import { Text } from "../Text/Text";
import type { DensityPadding } from "../../../core/index";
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
  background: "var(--dn-color-depth-1)",
  padding:
    "calc(0.5rem * var(--dn-padding-factor)) calc(0.75rem * var(--dn-padding-factor))",
};

export const ChatMessage = React.forwardRef<HTMLElement, ChatMessageProps>(
  (props, ref) => {
    const {
      animationKey,
      animate: shouldAnimate = false,
      author,
      padding = true,
      size,
      time,
      actions,
      style,
      className,
      children,
      ...messageProps
    } = props;
    const hasFooter = time != null || actions != null;

    return (
      <article
        ref={ref}
        {...messageProps}
        {...(hasFooter ? { "data-dn-reveal": "" } : {})}
        className={["dn-base-ui-chat-message", className]
          .filter(Boolean)
          .join(" ")}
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
          data-dn-radius={author === "user" ? "sm" : undefined}
          data-dn-padding={author === "user" && !padding ? "false" : undefined}
          style={
            author === "user"
              ? padding
                ? userBubbleStyle
                : { ...userBubbleStyle, padding: 0 }
              : undefined
          }
        >
          <div className="dn-base-ui-chat-message-content">
            {author === "agent" && typeof children === "string" ? (
              <Text animationKey={animationKey} animate={shouldAnimate}>
                {children}
              </Text>
            ) : (
              children
            )}
          </div>
        </div>
        {hasFooter ? (
          <footer
            className="dn-base-ui-chat-message-footer"
            data-dn-reveal-layout="reserve"
            data-dn-reveal-target="hover"
          >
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
