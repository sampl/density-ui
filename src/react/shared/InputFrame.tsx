import type { ReactNode } from "react";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../core/index";
import "./InputFrame.css";

type InputFrameProps = {
  children: ReactNode;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  appearance?: DensityAppearance;
  emphasis?: DensityEmphasis;
  size?: DensitySize;
};

export function InputFrame({
  children,
  childrenStart,
  childrenEnd,
  appearance,
  emphasis,
  size,
}: InputFrameProps) {
  return (
    <div
      className="dn-base-ui-input-frame"
      data-dn-appearance={appearance}
      data-dn-emphasis={emphasis}
      data-dn-radius="sm"
      data-dn-size={size}
      data-dn-typable=""
    >
      {childrenStart != null && (
        <div className="dn-base-ui-input-frame-slot">{childrenStart}</div>
      )}
      {children}
      {childrenEnd != null && (
        <div className="dn-base-ui-input-frame-slot">{childrenEnd}</div>
      )}
    </div>
  );
}
