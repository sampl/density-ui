import * as React from "react";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import { Button } from "../Button/Button";
import "./ChatInput.css";

export type ChatInputProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    border?: boolean;
    childrenStart?: React.ReactNode;
    childrenEnd?: React.ReactNode;
    appearance?: DensityAppearance;
    emphasis?: DensityEmphasis;
    size?: DensitySize;
    optionsContent?: React.ReactNode;
    submitAppearance?: DensityAppearance;
    submitEmphasis?: DensityEmphasis;
  };

const wrapperStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: 0,
  boxSizing: "border-box",
  width: "100%",
};

const textareaStyle: React.CSSProperties = {
  width: "100%",
  minWidth: 0,
  minHeight: "2rem",
  fieldSizing: "content",
  resize: "none",
  overflowY: "auto",
  border: 0,
  outline: 0,
  background: "transparent",
  color: "inherit",
  fontFamily: "var(--dn-font-family)",
  fontSize: "var(--dn-size-current-font)",
  lineHeight: "var(--dn-size-current-line)",
};

const controlsRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "0.5rem",
  width: "100%",
};

const controlsStartStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  flex: "0 1 auto",
  minWidth: 0,
};

const optionsStyle: React.CSSProperties = {
  flex: "0 0 auto",
};

const controlsEndStyle: React.CSSProperties = {
  flex: "0 0 auto",
  marginLeft: "auto",
};

const sendIconStyle: React.CSSProperties = {
  display: "block",
};

export const ChatInput = React.forwardRef<HTMLTextAreaElement, ChatInputProps>(
  (props, ref) => {
    const {
      appearance,
      emphasis,
      size,
      border = true,
      childrenStart,
      childrenEnd,
      optionsContent,
      submitAppearance = appearance,
      submitEmphasis = emphasis ?? "primary",
      rows = 1,
      disabled,
      form,
      className,
      style,
      ...textareaProps
    } = props;
    const borderedDataProps = border
      ? {
          "data-dn-appearance": appearance,
          "data-dn-emphasis": emphasis,
          "data-dn-radius": "md",
          "data-dn-typable": "",
          "data-dn-size": size,
        }
      : {
          "data-dn-size": size,
        };
    const borderedStyle = border
      ? {
          padding:
            "calc(var(--dn-size-current-height) * 0.25 * var(--dn-padding-factor))",
        }
      : null;

    return (
      <div
        {...borderedDataProps}
        className="dn-base-ui-chat-input-frame"
        data-disabled={disabled ? "" : undefined}
        style={{ ...wrapperStyle, ...borderedStyle }}
      >
        <textarea
          ref={ref}
          disabled={disabled}
          form={form}
          className={["dn-base-ui-chat-input", className]
            .filter(Boolean)
            .join(" ")}
          rows={rows}
          style={{
            ...textareaStyle,
            boxSizing: border ? "border-box" : undefined,
            padding: border
              ? "calc(var(--dn-size-current-height) * 0.125 * var(--dn-padding-factor))"
              : 0,
            ...style,
          }}
          {...textareaProps}
        />
        <div style={controlsRowStyle}>
          {childrenStart != null ? (
            <div style={controlsStartStyle}>{childrenStart}</div>
          ) : null}
          {optionsContent ? (
            <div style={optionsStyle}>{optionsContent}</div>
          ) : null}
          {childrenEnd != null ? (
            <div style={controlsEndStyle}>{childrenEnd}</div>
          ) : null}
          <Button
            aria-label="Send message"
            appearance={submitAppearance}
            emphasis={submitEmphasis}
            disabled={disabled}
            form={form}
            size={size}
            radius="full"
            square
            type="submit"
          >
            <svg
              aria-hidden="true"
              fill="none"
              focusable="false"
              height="18"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              style={sendIconStyle}
              viewBox="0 0 24 24"
              width="18"
            >
              <path d="m12 19 0-14" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </Button>
        </div>
      </div>
    );
  },
);

ChatInput.displayName = "ChatInput";
