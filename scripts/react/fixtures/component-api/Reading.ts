type ReadingMode =
  | { value: number; items?: never; segments?: number }
  | { items: number[]; value?: never; segments?: never };

export type ReadingProps = ReadingMode & { label?: string };

export function Reading(props: ReadingProps) {
  return props;
}
