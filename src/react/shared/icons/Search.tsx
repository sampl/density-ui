import type { SVGProps } from "react";

export function Search(props: SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" height="16" viewBox="0 0 16 16" width="16" {...props}>
      <circle cx="7" cy="7" r="3.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m10 10 3 3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
