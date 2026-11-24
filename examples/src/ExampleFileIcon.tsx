import iconLicense from "./assets/ide/LICENSE?url&no-inline";
import astroIcon from "./assets/ide/astro.svg?url";
import cssIcon from "./assets/ide/css.svg?url";
import documentIcon from "./assets/ide/document.svg?url";
import folderIcon from "./assets/ide/folder-base.svg?url";
import componentsFolderIcon from "./assets/ide/folder-components.svg?url";
import sourceFolderIcon from "./assets/ide/folder-src.svg?url";
import javascriptIcon from "./assets/ide/javascript.svg?url";
import jsonIcon from "./assets/ide/json.svg?url";
import markdownIcon from "./assets/ide/markdown.svg?url";
import reactIcon from "./assets/ide/react.svg?url";
import typescriptIcon from "./assets/ide/typescript.svg?url";

export { iconLicense as exampleFileIconLicense };

const fileIcons: Partial<Record<string, string>> = {
  astro: astroIcon,
  css: cssIcon,
  json: jsonIcon,
  md: markdownIcon,
  mjs: javascriptIcon,
  ts: typescriptIcon,
  tsx: reactIcon,
};

const folderIcons: Partial<Record<string, string>> = {
  components: componentsFolderIcon,
  src: sourceFolderIcon,
};

export function ExampleFileIcon({
  name,
  folder = false,
  size = 14,
}: {
  name: string;
  folder?: boolean;
  size?: number;
}) {
  const source = folder
    ? (folderIcons[name] ?? folderIcon)
    : (fileIcons[name.split(".").pop() ?? ""] ?? documentIcon);

  return <img src={source} alt="" width={size} height={size} />;
}
