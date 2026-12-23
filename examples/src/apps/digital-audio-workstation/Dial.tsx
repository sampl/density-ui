export function Dial({ color, position }: { color: string; position: number }) {
  return (
    <svg width="28" height="28" viewBox="-14 -14 28 28" aria-hidden="true">
      <g transform="rotate(135)" fill="none" strokeWidth="2.5">
        <circle
          r="11"
          pathLength="100"
          strokeDasharray="75 100"
          stroke="var(--dn-color-border-strong)"
        />
        <circle
          r="11"
          pathLength="100"
          strokeDasharray={`${75 * position} 100`}
          stroke={color}
        />
      </g>
      <circle
        r="8"
        fill="var(--dn-color-depth-2)"
        stroke="var(--dn-color-border)"
      />
      <path
        d="M0 -3V-7"
        stroke="currentColor"
        strokeWidth="1.5"
        transform={`rotate(${270 * position - 135})`}
      />
    </svg>
  );
}
