// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import ContentDashboardExample from "./ContentDashboardExample";

test("the article sidebar matches control sizes and spaces the rows inside the scroll area", () => {
  render(<ContentDashboardExample />);

  const articleSidebar = screen.getByRole("complementary", {
    name: "Articles",
  });
  const sidebar = within(articleSidebar);
  const search = sidebar.getByRole("textbox", { name: "Search articles" });
  const add = sidebar.getByRole("button", { name: "Add article" });
  expect(search.getAttribute("data-dn-size")).toBe("md");
  expect(search.closest("[data-dn-depth]")).toBe(articleSidebar);
  expect(add.closest("[data-dn-depth]")).toBe(articleSidebar);
  expect(articleSidebar.getAttribute("data-dn-depth")).toBe("0");
  expect(add.getAttribute("data-dn-size")).toBe("md");
  expect(articleSidebar.getAttribute("data-dn-gap")).toBe("none");

  const list = sidebar.getByRole("list", { name: "Article list" });
  expect(list.closest("[data-dn-depth]")?.getAttribute("data-dn-depth")).toBe(
    "0",
  );
  const articleRows = within(list).getAllByRole("listitem");
  expect(articleRows).toHaveLength(24);
  const [first, second] = articleRows;
  expect(
    within(first).getByRole("button", { name: /^Homepage refresh/ }),
  ).toBeTruthy();
  expect(
    within(second).getByRole("button", { name: /^Release notes/ }),
  ).toBeTruthy();
  expect(list.getAttribute("data-dn-gap")).toBe("xl");
  expect(list.closest(".dn-base-ui-scroll-area-viewport")).toBeTruthy();
});

test("the editor and preview use larger labels and the top bar keeps navigation and actions", () => {
  render(<ContentDashboardExample />);

  const toolbar = within(
    screen.getByRole("group", { name: "Content toolbar" }),
  );
  expect(toolbar.queryByText("CMS", { exact: true })).toBeNull();
  expect(
    toolbar.getByRole("navigation", { name: "Content sections" }),
  ).toBeTruthy();
  expect(toolbar.getByRole("button", { name: "Export" })).toBeTruthy();
  expect(toolbar.getByRole("button", { name: "Publish" })).toBeTruthy();

  const editor = within(screen.getByRole("main"));
  expect(editor.getByText("Edit article").getAttribute("data-dn-size")).toBe(
    "sm",
  );
  expect(editor.queryByText("saved", { exact: true })).toBeNull();
  expect(editor.getByRole("button", { name: "Save" })).toBeTruthy();
  expect(
    editor
      .getAllByRole("textbox")
      .map((control) => control.getAttribute("data-dn-size")),
  ).toEqual(["md", "md", "md", "md", "md", "md"]);

  const preview = within(
    screen.getByRole("complementary", { name: "Article preview" }),
  );
  expect(preview.getByText("Preview").getAttribute("data-dn-size")).toBe("sm");
  expect(preview.queryByText("Review")).toBeNull();
  expect(preview.queryByText("Product updates")).toBeNull();
  expect(
    preview.getByRole("heading", { name: "Homepage refresh" }),
  ).toBeTruthy();
});

test("article form edits stay local to the editor", () => {
  render(<ContentDashboardExample />);
  const editor = within(screen.getByRole("main"));
  const title = editor.getByRole("textbox", { name: "Title" });
  const subtitle = editor.getByRole("textbox", { name: "Subtitle" });

  fireEvent.change(title, { target: { value: "A revised title" } });
  fireEvent.change(subtitle, { target: { value: "A revised subtitle" } });

  expect((title as HTMLInputElement).value).toBe("A revised title");
  expect((subtitle as HTMLTextAreaElement).value).toBe("A revised subtitle");
  expect(
    screen.getByRole("heading", { name: "Homepage refresh" }),
  ).toBeTruthy();
});

test("the editor form and preview article scroll independently below their headers", () => {
  render(<ContentDashboardExample />);

  const viewport = ".dn-base-ui-scroll-area-viewport";
  const editor = within(screen.getByRole("main"));
  const formViewport = editor.getByLabelText("Thumbnail").closest(viewport);
  const preview = within(
    screen.getByRole("complementary", { name: "Article preview" }),
  );
  const articleViewport = preview.getByRole("article").closest(viewport);

  expect(formViewport?.contains(editor.getByLabelText("Body"))).toBe(true);
  expect(articleViewport?.contains(preview.getByText("Why it matters"))).toBe(
    true,
  );
  expect(formViewport).not.toBe(articleViewport);
  expect(editor.getByText("Edit article").closest(viewport)).toBeNull();
  expect(
    editor.getByRole("button", { name: "Save" }).closest(viewport),
  ).toBeNull();
  expect(preview.getByText("Preview").closest(viewport)).toBeNull();
});
