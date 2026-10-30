// This module guards the editorial comparison index before pages consume it.
// The feature tuple defines the exact data contract shared by each competitor.
// Keep the curated display order here so additions remain intentional.
import designSystemIndexJson from "./designSystemIndex.json" with { type: "json" };

export const COMPARISON_FEATURES = [
  "cleanModernDesign",
  "dataHeavyApps",
  "styleLibrary",
  "price",
  "updates",
] as const;

// TODO: Add Reshaped and Untitled when their comparison entries are ready.
export const COMPARISON_DESIGN_SYSTEM_KEYS = [
  "density",
  "muiX",
  "mui",
  "antDesign",
  "shadcn",
  "vanilla",
] as const;

export type ComparisonDesignSystemKey =
  (typeof COMPARISON_DESIGN_SYSTEM_KEYS)[number];
export type ComparisonFeature = (typeof COMPARISON_FEATURES)[number];
export type ComparisonAnswer = "yes" | "no" | "somewhat" | "free" | "paid";

export type DesignSystemIndexEntry = {
  id: string;
  name: string;
  officialWebsiteUrl: string;
  showInComparisonTable: boolean;
} & Record<ComparisonFeature, ComparisonAnswer>;

function isDesignSystemIndexEntry(
  value: unknown,
): value is DesignSystemIndexEntry {
  if (!value || typeof value !== "object") {
    return false;
  }

  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === "string" &&
    typeof entry.name === "string" &&
    typeof entry.officialWebsiteUrl === "string" &&
    typeof entry.showInComparisonTable === "boolean" &&
    COMPARISON_FEATURES.every((feature) => {
      const answer = entry[feature];
      return ["yes", "no", "somewhat", "free", "paid"].includes(String(answer));
    })
  );
}

function validateDesignSystemIndex(value: unknown): DesignSystemIndexEntry[] {
  if (!Array.isArray(value) || !value.every(isDesignSystemIndexEntry)) {
    throw new Error("Design system index must contain valid design systems.");
  }

  const designSystemIds = new Set<string>();
  for (const designSystem of value) {
    if (designSystemIds.has(designSystem.id)) {
      throw new Error(
        `Design system index contains duplicate id: ${designSystem.id}.`,
      );
    }
    designSystemIds.add(designSystem.id);

    if (
      designSystem.officialWebsiteUrl !== "/" &&
      !designSystem.officialWebsiteUrl.startsWith("https://")
    ) {
      throw new Error(
        `Design system ${designSystem.id} must use a secure official website URL.`,
      );
    }
  }

  if (
    [...designSystemIds].sort().join(",") !==
    [...COMPARISON_DESIGN_SYSTEM_KEYS].sort().join(",")
  ) {
    throw new Error(
      "Design system index entries must match the declared design system keys.",
    );
  }

  return value;
}

export const designSystemIndex = validateDesignSystemIndex(
  designSystemIndexJson,
);

export const comparisonDesignSystemIndex = designSystemIndex.filter(
  ({ showInComparisonTable }) => showInComparisonTable,
);
