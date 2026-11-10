export function StudioMark({ label }: { label?: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d="M2 12 12 2h10L12 12H2Zm0 10 10-10h10L12 22H2Z" />
    </svg>
  );
}
