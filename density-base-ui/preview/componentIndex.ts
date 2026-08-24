import componentIndexJson from "../../../density-www/src/data/componentIndex.json";

export type GalleryComponent = {
  id: string;
  name: string;
  category: string;
  status: "built" | "planned";
};

export const builtComponents = (
  componentIndexJson as GalleryComponent[]
).filter((component) => component.status === "built");

export const alphabetizedBuiltComponents = [...builtComponents].sort(
  (left, right) => left.name.localeCompare(right.name),
);
