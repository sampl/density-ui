import { useEffect, useRef, useState } from "react";

type PaneSizes = Readonly<Record<string, number | undefined>>;
type Snapshot = { key: string; sizes: PaneSizes };

const emptySizes: PaneSizes = {};

function isPaneSize(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function readSizes(key: string): PaneSizes {
  try {
    const saved: unknown = JSON.parse(
      window.localStorage.getItem(key) ?? "null",
    );
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      return Object.fromEntries(
        Object.entries(saved).filter(([, value]) => isPaneSize(value)),
      );
    }
  } catch {
    // Browser storage can be unavailable or contain an older, invalid value.
  }
  return emptySizes;
}

export function useExamplePaneSizes(exampleId: string) {
  const key = `density-ui:example-pane-sizes:v1:${exampleId}`;
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const latest = useRef<Snapshot>(undefined);

  useEffect(() => {
    const restored = { key, sizes: readSizes(key) };
    latest.current = restored;
    setSnapshot(restored);
  }, [key]);

  function setSize(boundaryId: string, size: number) {
    if (!isPaneSize(size)) return;
    const current =
      latest.current?.key === key ? latest.current.sizes : emptySizes;
    if (current[boundaryId] === size) return;

    // Merge other boundaries so two copies of the same example can save independently.
    const sizes = { ...current, ...readSizes(key), [boundaryId]: size };
    const next = { key, sizes };
    latest.current = next;
    setSnapshot(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(sizes));
    } catch {
      // Keep the live layout usable when storage writes fail.
    }
  }

  return [
    snapshot?.key === key ? snapshot.sizes : emptySizes,
    setSize,
  ] as const;
}
