import * as React from "react";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import { Button } from "./Button";

export type ChatInputProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    border?: boolean;
    childrenStart?: React.ReactNode;
    childrenEnd?: React.ReactNode;
    emphasis?: DensityEmphasis;
    size?: DensitySize;
    optionsContent?: React.ReactNode;
    padding?: DensityPadding;
    submitEmphasis?: DensityEmphasis;
  };

const wrapperStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: "0.5rem",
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
  padding: 0,
  background: "transparent",
  color: "inherit",
  font: "inherit",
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

const submitButtonSizeByInputSize: Record<DensitySize, DensitySize> = {
  "2xs": "sm",
  xs: "md",
  sm: "lg",
  md: "xl",
  lg: "2xl",
  xl: "3xl",
  "2xl": "3xl",
  "3xl": "3xl",
};

const getSubmitButtonSize = (inputSize: DensitySize | undefined) =>
  submitButtonSizeByInputSize[inputSize ?? "md"];

export const ChatInput = React.forwardRef<HTMLTextAreaElement, ChatInputProps>(
  (props, ref) => {
    const {
      emphasis,
      size,
      border = true,
      childrenStart,
      childrenEnd,
      optionsContent,
      padding = "md",
      submitEmphasis = "primary",
      rows = 1,
      style,
      ...textareaProps
    } = props;
    const borderedDataProps = border
      ? {
          "data-dn-emphasis": emphasis,
          "data-dn-padding": padding,
          "data-dn-presentation": "input",
          "data-dn-size": size,
        }
      : {
          "data-dn-size": size,
        };
    const borderedStyle = border
      ? { padding: "var(--dn-size-control-pad)" }
      : null;

    return (
      <div {...borderedDataProps} style={{ ...wrapperStyle, ...borderedStyle }}>
        <textarea
          ref={ref}
          rows={rows}
          style={{ ...textareaStyle, ...style }}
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
            emphasis={submitEmphasis}
            size={getSubmitButtonSize(size)}
            rounded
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
