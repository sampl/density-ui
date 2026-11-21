import { publicExampleComponents } from "examples/public-apps";
import { expect, test } from "vitest";
import { examples } from "@/examples";

test("the preview bundle registers exactly the public examples", () => {
  expect(publicExampleComponents).toEqual(
    Object.fromEntries(examples.map(({ id, component }) => [id, component])),
  );
});
