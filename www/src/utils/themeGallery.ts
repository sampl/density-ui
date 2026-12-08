import { densityThemes, type DensityTheme } from "density-ui/theme";
import type { ExampleId } from "@/examples";

export const defaultThemeGalleryThemeId = "density-modern-light";
export const defaultThemeGalleryExampleId: ExampleId = "stock-trading-tool";
export const themeParam = "theme";
export const themeExampleParam = "example";

export const themeRedirectPaths = densityThemes.map((theme) => ({
  params: { id: theme.id },
  props: { theme },
}));

export function themeHref(
  themeId: string,
  exampleId = defaultThemeGalleryExampleId,
) {
  const params = new URLSearchParams();
  if (themeId) params.set(themeParam, themeId);
  if (exampleId !== defaultThemeGalleryExampleId) {
    params.set(themeExampleParam, exampleId);
  }
  const search = params.toString();
  return search ? `/themes/?${search}` : "/themes/";
}

export function getThemeGalleryTheme(
  id: string | null | undefined,
): DensityTheme {
  return (
    densityThemes.find((theme) => theme.id === id) ??
    densityThemes.find((theme) => theme.id === defaultThemeGalleryThemeId)!
  );
}

export function themeSourceHref(themeId: string) {
  return `https://github.com/sampl/density-ui/blob/main/src/theme/themes/${themeId}.css`;
}

export function exampleInspectHref(exampleId: ExampleId) {
  return `/examples/${exampleId}/inspect/`;
}

export function exampleStandaloneHref(exampleId: ExampleId) {
  return `/examples/${exampleId}/preview/`;
}

export function getThemeRedirectUrl(href: string, location: URL) {
  const destination = new URL(href, location);
  const exampleId = location.searchParams.get(themeExampleParam);
  if (exampleId) destination.searchParams.set(themeExampleParam, exampleId);
  destination.hash = location.hash;
  return destination;
}
