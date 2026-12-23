export function Scrubber({
  fraction,
  scrollTop = 0,
}: {
  fraction: number;
  scrollTop?: number;
}) {
  return (
    <svg
      className="daw-scrubber"
      x={`${fraction * 100}%`}
      overflow="visible"
      fill="var(--dn-color-text)"
    >
      <rect x="-.8" width="1.6" height="100%" />
      <path transform={`translate(0 ${scrollTop})`} d="M-6 0H6V8L0 15L-6 8Z" />
    </svg>
  );
}
