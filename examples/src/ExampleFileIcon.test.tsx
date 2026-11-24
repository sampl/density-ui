// @vitest-environment jsdom
import "../../src/react/test/setup";
import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { ExampleFileIcon } from "./ExampleFileIcon";

test.each([
  ["page.astro", "astro"],
  ["styles.css", "css"],
  ["package.json", "json"],
  ["README.md", "markdown"],
  ["config.mjs", "javascript"],
  ["types.ts", "typescript"],
  ["App.tsx", "react"],
])("%s uses its existing file-type artwork", (name, icon) => {
  const { container } = render(<ExampleFileIcon name={name} />);
  const image = container.querySelector("img")!;
  expect(image.src).toContain(`/assets/ide/${icon}.svg`);
  expect(image.alt).toBe("");
  expect(image.width).toBe(14);
  expect(image.height).toBe(14);
});

test.each([
  ["src", "folder-src"],
  ["components", "folder-components"],
  ["Product", "folder-base"],
])("%s folders share the existing folder artwork", (name, icon) => {
  const { container } = render(<ExampleFileIcon name={name} folder />);
  expect(container.querySelector("img")!.src).toContain(
    `/assets/ide/${icon}.svg`,
  );
});

test.each([
  "Project brief.docx",
  "Budget.xlsx",
  "Team photo.png",
  "Proposal.pdf",
  "unknown",
  "",
])("%s uses the generic document fallback", (name) => {
  const { container } = render(<ExampleFileIcon name={name} size={64} />);
  const image = container.querySelector("img")!;
  expect(image.src).toContain("/assets/ide/document.svg");
  expect(image.width).toBe(64);
  expect(image.height).toBe(64);
});
