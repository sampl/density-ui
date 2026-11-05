import {
  componentApiMetadata,
  type ComponentApiComponent,
} from "density-ui/react/component-api";
import {
  componentIndex,
  type ComponentIndexEntry,
} from "../data/componentIndex";

export type RelatedComponentDocs = {
  name: string;
  href: string;
  description: string;
};

export function getRelatedComponentDocs(
  pathname: string,
  metadata: readonly ComponentApiComponent[] = componentApiMetadata.components,
  entries: readonly ComponentIndexEntry[] = componentIndex,
): RelatedComponentDocs[] {
  const docsPathname = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const component = entries.find(
    (entry) =>
      entry.status === "built" && entry.densityDocsUrl === docsPathname,
  );
  const relationships = metadata.find(
    (entry) => entry.name === component?.name,
  )?.relatedComponents;

  return (relationships ?? []).flatMap((relationship) => {
    const target = entries.find(
      (entry) =>
        entry.name === relationship.component &&
        entry.status === "built" &&
        entry.densityDocsUrl,
    );
    return target?.densityDocsUrl
      ? [
          {
            name: target.name,
            href: target.densityDocsUrl,
            description: relationship.description,
          },
        ]
      : [];
  });
}
