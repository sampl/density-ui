import { expect, test } from "vitest";
import {
  screenshotPath,
  screenshotSize,
  selectExamples,
  verifyExamplePreviews,
} from "./generate-example-previews.mjs";

const catalog = [
  { id: "public-example", secret: false },
  { id: "secret-example", secret: true },
];

test("capture includes the complete catalog by default and validates requested IDs", () => {
  expect(selectExamples(catalog, [])).toEqual(catalog);
  expect(
    selectExamples(catalog, ["--", "secret-example", "secret-example"]),
  ).toEqual([catalog[1]]);
  expect(() => selectExamples(catalog, ["missing"])).toThrow(
    "Unknown example: missing",
  );
  expect(screenshotSize).toEqual({ width: 1200, height: 675 });
});

test("secret screenshots stay outside website assets", () => {
  expect(screenshotPath(catalog[0])).toMatch(
    /www\/public\/example-previews\/public-example\.png$/,
  );
  expect(screenshotPath(catalog[1])).toMatch(
    /previews\/examples\/screenshots\/secret-example\.png$/,
  );
  expect(screenshotPath(catalog[1])).not.toContain("www/");
});

test("verification requires a correctly sized PNG for every requested example", async () => {
  const bytes = Buffer.alloc(24);
  Buffer.from("89504e470d0a1a0a", "hex").copy(bytes);
  bytes.writeUInt32BE(1200, 16);
  bytes.writeUInt32BE(675, 20);
  const paths = [];
  await verifyExamplePreviews(catalog, async (path) => {
    paths.push(path);
    return bytes;
  });
  expect(paths).toEqual(catalog.map(screenshotPath));
  bytes.writeUInt32BE(676, 20);
  await expect(
    verifyExamplePreviews(catalog, async () => bytes),
  ).rejects.toThrow("expected a 1200×675 PNG");
  await expect(
    verifyExamplePreviews(catalog, async () => {
      throw new Error("Missing screenshot");
    }),
  ).rejects.toThrow("Missing screenshot");
});
