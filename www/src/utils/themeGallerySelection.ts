import { useSyncExternalStore } from "react";
import type { ExampleId } from "@/examples";
import {
  defaultThemeGalleryExampleId,
  getThemeGalleryTheme,
  themeHref,
  themeParam,
  themeExampleParam,
} from "./themeGallery";

const selectionChangeEvent = "density:theme-gallery-change";

function readSearch() {
  return window.location.search;
}

function subscribeToSelection(callback: () => void) {
  window.addEventListener(selectionChangeEvent, callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(selectionChangeEvent, callback);
    window.removeEventListener("popstate", callback);
  };
}

function useSelectionParams() {
  return new URLSearchParams(
    useSyncExternalStore(subscribeToSelection, readSearch, () => ""),
  );
}

export function useThemeGalleryTheme() {
  return getThemeGalleryTheme(useSelectionParams().get(themeParam)).id;
}

export function useThemeGalleryExample(exampleIds: readonly ExampleId[]) {
  const requestedId = useSelectionParams().get(themeExampleParam);
  return (
    exampleIds.find((id) => id === requestedId) ?? defaultThemeGalleryExampleId
  );
}

function setSelection(name: string, value: string | undefined) {
  const url = new URL(window.location.href);
  if (value === undefined) {
    url.searchParams.delete(name);
  } else {
    url.searchParams.set(name, value);
  }
  const params = new URLSearchParams();
  for (const key of [themeParam, themeExampleParam]) {
    const value = url.searchParams.get(key);
    if (value !== null) params.set(key, value);
    url.searchParams.delete(key);
  }
  for (const [key, value] of url.searchParams) params.append(key, value);
  url.search = params.toString();
  if (url.href === window.location.href) return;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(selectionChangeEvent));
}

export function selectThemeGalleryExample(id: ExampleId) {
  setSelection(
    themeExampleParam,
    id === defaultThemeGalleryExampleId ? undefined : id,
  );
}

export function selectThemeGalleryTheme(id: string) {
  setSelection(themeParam, id);
}
