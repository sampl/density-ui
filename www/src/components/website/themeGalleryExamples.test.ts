import { publicExampleComponents } from "density-examples/public-apps";
import { expect, test } from "vitest";
import { examples, getExampleById } from "@/examples";

test("the preview bundle registers exactly the public examples", () => {
  expect(publicExampleComponents).toEqual(
    Object.fromEntries(examples.map(({ id, component }) => [id, component])),
  );
});

test.each([
  ["document-editor", "Document editor"],
  ["file-browser", "File browser"],
  ["digital-audio-workstation", "Audio workstation (DAW)"],
  ["video-editor", "Video editor"],
  ["browser-devtools", "Browser DevTools"],
])(
  "the public site exposes %s in its catalog and theme gallery",
  (id, title) => {
    const example = getExampleById(id);
    expect(example?.title).toBe(title);
    expect(examples.some((entry) => entry.id === id)).toBe(true);
    expect(
      publicExampleComponents[id as keyof typeof publicExampleComponents],
    ).toBe(example?.component);
  },
);

test.each(["employee-directory", "election-night"])(
  "%s stays outside the public theme gallery",
  (id) => {
    expect(getExampleById(id)).toBeUndefined();
    expect(examples.some((entry) => entry.id === id)).toBe(false);
    expect(
      publicExampleComponents[id as keyof typeof publicExampleComponents],
    ).toBeUndefined();
  },
);
