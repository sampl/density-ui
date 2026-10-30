import type { ComponentApiAnnotations } from "./componentApiTypes";
import annotations from "./componentApiAnnotations.json";

/**
 * Editorial additions for facts TypeScript cannot prove, such as rendered DOM
 * behavior. Entries supplement generated data; they never replace it.
 */
export const componentApiAnnotations = annotations as ComponentApiAnnotations;
