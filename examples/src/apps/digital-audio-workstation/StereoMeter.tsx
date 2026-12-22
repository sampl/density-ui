import { useId } from "react";

export function StereoMeter({
  levels,
  label,
  width = 15,
  height = "80%",
}: {
  levels: number[];
  label: string;
  width?: number | string;
  height?: number | string;
}) {
  const meter = useId();
  return (
    <svg
      role="img"
      aria-label={label}
      width={width}
      height={height}
      viewBox="0 0 15 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={meter} x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="var(--dn-color-green)" />
          <stop offset=".7" stopColor="var(--dn-color-green)" />
          <stop offset=".9" stopColor="var(--dn-color-yellow)" />
          <stop offset="1" stopColor="var(--dn-color-red)" />
        </linearGradient>
      </defs>
      <path d="M0 0h6v100H0ZM8 0h6v100H8Z" fill="var(--dn-color-depth--2)" />
      {levels.map((value, side) => (
        <rect
          key={side}
          x={side * 8}
          y={100 - value}
          width={6}
          height={value}
          fill={`url(#${meter})`}
        />
      ))}
      <path
        d="M0 0V100"
        stroke="var(--dn-color-depth--2)"
        strokeWidth="30"
        strokeDasharray="1.5 6"
      />
    </svg>
  );
}
