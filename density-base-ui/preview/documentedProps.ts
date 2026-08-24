type DocumentedProp = {
  name: string;
  values: Array<boolean | string>;
};

const componentDocuments = import.meta.glob<string>(
  "../../../density-www/src/content/docs/components/*.mdx",
  { eager: true, query: "?raw", import: "default" },
);

function parseValues(valueCell: string): Array<boolean | string> {
  const codeValues = [...valueCell.matchAll(/`([^`]+)`/g)]
    .map(([, value]) => value)
    .filter(
      (value) =>
        !/[{[?(]/.test(value) &&
        !["string", "number", "React.ReactNode"].includes(value),
    );
  if (codeValues.length > 0) return codeValues;
  if (/Boolean/.test(valueCell)) return [true, false];

  const numericRange = valueCell.match(/(\d+)\s+through\s+(\d+)/);
  if (numericRange) {
    const firstValue = Number(numericRange[1]);
    const lastValue = Number(numericRange[2]);
    return Array.from({ length: lastValue - firstValue + 1 }, (_, index) =>
      String(firstValue + index),
    );
  }

  return [];
}

function parseDocumentedProps(document: string): DocumentedProp[] {
  const apiTable = document.split('<Fragment slot="api">')[1] ?? "";
  return apiTable
    .split("\n")
    .filter((line) => line.startsWith("|") && !line.includes("---"))
    .slice(1)
    .flatMap((line) => {
      const cells = line.split("|").map((cell) => cell.trim());
      const name = cells[1]?.match(/`([^`]+)`/)?.[1];
      if (!name) return [];
      return [{ name, values: parseValues(cells[3] ?? "") }];
    });
}

export const documentedPropsByComponent = Object.fromEntries(
  (Object.entries(componentDocuments) as Array<[string, string]>)
    .filter(([path]) => !path.endsWith("/index.mdx"))
    .map(([path, document]) => [
      path.match(/\/([^/]+)\.mdx$/)?.[1] ?? path,
      parseDocumentedProps(document),
    ]),
);
