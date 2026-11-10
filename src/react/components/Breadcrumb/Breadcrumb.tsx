import type { DensitySize } from "../../../core/index";
import type { ReactNode } from "react";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import type { TextEmphasis } from "../Text/Text";
import "./Breadcrumb.css";

export type BreadcrumbItem =
  | {
      label: string;
      href?: string;
      childrenStart?: ReactNode;
      content?: never;
    }
  | {
      content: ReactNode;
      label?: string;
      href?: never;
      childrenStart?: never;
    };

export type BreadcrumbProps = {
  "aria-label"?: string;
  items: BreadcrumbItem[];
  size?: DensitySize;
  emphasis?: TextEmphasis;
  separator?: "chevron" | "slash";
};

export function Breadcrumb({
  "aria-label": ariaLabel = "Breadcrumb",
  items,
  size,
  emphasis = "primary",
  separator = "chevron",
}: BreadcrumbProps) {
  const separatorElement =
    separator === "slash" ? (
      <span aria-hidden="true" className="dn-base-ui-breadcrumb__separator">
        /
      </span>
    ) : (
      <ChevronRight
        aria-hidden="true"
        className="dn-base-ui-breadcrumb__separator"
      />
    );
  return (
    <nav
      aria-label={ariaLabel}
      className="dn-base-ui-breadcrumb-nav"
      data-dn-size={size}
    >
      <ol className="dn-base-ui-breadcrumb" data-dn-emphasis={emphasis}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          const label = (
            <>
              {item.childrenStart != null && (
                <span
                  className="dn-base-ui-breadcrumb-start"
                  aria-hidden="true"
                >
                  {item.childrenStart}
                </span>
              )}
              {item.label}
            </>
          );
          return (
            <li
              className="dn-base-ui-breadcrumb__item"
              key={`${item.label ?? ""}-${index}`}
            >
              {index > 0 && separatorElement}
              {item.content ??
                (item.href && !isCurrent ? (
                  <a className="dn-base-ui-breadcrumb-label" href={item.href}>
                    {label}
                  </a>
                ) : (
                  <span
                    aria-current={isCurrent ? "page" : undefined}
                    className="dn-base-ui-breadcrumb-label"
                  >
                    {label}
                  </span>
                ))}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
