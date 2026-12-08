import { publicExampleComponents } from "density-examples/public-apps";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import type { Example, ExampleId } from "@/examples";
import {
  exampleInspectHref,
  exampleStandaloneHref,
  themeHref,
} from "@/utils/themeGallery";
import {
  selectThemeGalleryExample,
  useThemeGalleryExample,
} from "@/utils/themeGallerySelection";

interface PickerProps {
  options: readonly Pick<Example, "id" | "title">[];
}

export function ThemeExamplePicker({ options }: PickerProps) {
  const exampleIds = options.map((example) => example.id);
  const exampleId = useThemeGalleryExample(exampleIds);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => setIsReady(true), []);

  useEffect(() => {
    for (const link of document.querySelectorAll<HTMLAnchorElement>(
      "a[data-theme-gallery-link]",
    )) {
      link.href = themeHref(link.dataset.themeGalleryLink ?? "", exampleId);
    }
    const standaloneLink = document.querySelector<HTMLAnchorElement>(
      ".theme-gallery-preview [data-example-standalone-link]",
    );
    if (standaloneLink) standaloneLink.href = exampleStandaloneHref(exampleId);
  }, [exampleId]);

  return (
    <div className="theme-gallery-example-picker">
      <select
        aria-label="Example"
        disabled={!isReady}
        value={exampleId}
        onChange={(event) => {
          const id = exampleIds.find((id) => id === event.currentTarget.value);
          if (id) selectThemeGalleryExample(id);
        }}
      >
        {options.map((example) => (
          <option key={example.id} value={example.id}>
            {example.title}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" size={14} />
    </div>
  );
}

interface PreviewProps {
  exampleIds: readonly ExampleId[];
}

export default function ThemeGalleryPreview({ exampleIds }: PreviewProps) {
  const exampleId = useThemeGalleryExample(exampleIds);
  const Example = publicExampleComponents[exampleId];

  return (
    <div
      className="theme-gallery-example"
      data-dn-depth="0"
      data-preview-loupe-url={exampleInspectHref(exampleId)}
    >
      {Example && <Example key={exampleId} />}
    </div>
  );
}
