// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import ThemeGalleryPreview, { ThemeExamplePicker } from "./ThemeGalleryPreview";
import ThemeGallerySelection from "./ThemeGallerySelection";

vi.mock("density-examples/public-apps", () => ({
  publicExampleComponents: {
    "ai-chat-app": () => <div>Chat preview</div>,
    "stock-trading-tool": () => <div>Trading preview</div>,
  },
}));

const options = [
  { id: "ai-chat-app", title: "AI chat" },
  { id: "stock-trading-tool", title: "Trading terminal" },
] as const;
const exampleIds = options.map(({ id }) => id);

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

test("the example picker has an accessible name without a visible label", () => {
  render(<ThemeExamplePicker options={options} />);

  expect(screen.getByRole("combobox", { name: "Example" })).toBeTruthy();
  expect(screen.queryByText("Example")).toBeNull();
});

test("the example picker enables after hydration", () => {
  const picker = <ThemeExamplePicker options={options} />;
  const container = document.createElement("div");
  container.innerHTML = renderToString(picker);

  expect(container.querySelector("select")?.disabled).toBe(true);

  render(picker, { container, hydrate: true });
  expect(container.querySelector("select")?.disabled).toBe(false);
});

test.each(["", "?example=unknown", "?example=map-explorer"])(
  "the theme preview falls back to Trading terminal for %j",
  (search) => {
    window.history.replaceState(null, "", `/themes/${search}`);
    render(<ThemeGalleryPreview exampleIds={exampleIds} />);
    expect(screen.getByText("Trading preview")).toBeTruthy();
    expect(screen.queryByText("Chat preview")).toBeNull();
  },
);

test("the picker loads and preserves a public example across theme links", () => {
  window.history.replaceState(
    null,
    "",
    "/themes/?theme=density-modern-light&example=ai-chat-app&keep=value#preview",
  );
  render(
    <>
      <ThemeExamplePicker options={options} />
      <ThemeGalleryPreview exampleIds={exampleIds} />
      <a
        href="/themes/?theme=density-acid-dark"
        data-theme-gallery-link="density-acid-dark"
      >
        Acid in footer
      </a>
      <a href="/themes/" data-theme-gallery-link="">
        View all themes
      </a>
    </>,
  );

  const picker = screen.getByRole<HTMLSelectElement>("combobox", {
    name: "Example",
  });
  const footerAcidLink = screen.getByRole("link", { name: "Acid in footer" });
  const viewAllLink = screen.getByRole("link", { name: "View all themes" });
  expect(picker.value).toBe("ai-chat-app");
  expect(screen.getByText("Chat preview")).toBeTruthy();
  expect(screen.queryByText("Trading preview")).toBeNull();
  expect(footerAcidLink.getAttribute("href")).toBe(
    "/themes/?theme=density-acid-dark&example=ai-chat-app",
  );
  expect(viewAllLink.getAttribute("href")).toBe("/themes/?example=ai-chat-app");
  fireEvent.change(picker, { target: { value: "stock-trading-tool" } });

  expect(window.location.search).toBe("?theme=density-modern-light&keep=value");
  expect(window.location.hash).toBe("#preview");
  expect(screen.getByText("Trading preview")).toBeTruthy();
  expect(screen.queryByText("Chat preview")).toBeNull();
  expect(footerAcidLink.getAttribute("href")).toBe(
    "/themes/?theme=density-acid-dark",
  );
  expect(viewAllLink.getAttribute("href")).toBe("/themes/");

  fireEvent.change(picker, { target: { value: "ai-chat-app" } });

  expect(new URL(window.location.href).searchParams.get("example")).toBe(
    "ai-chat-app",
  );
  expect(footerAcidLink.getAttribute("href")).toBe(
    "/themes/?theme=density-acid-dark&example=ai-chat-app",
  );
});

test("theme selection updates the same preview and retains the example URL", () => {
  window.history.replaceState(
    null,
    "",
    "/themes/?theme=density-acid-dark&example=ai-chat-app",
  );
  render(
    <ThemeGallerySelection>
      <div
        role="region"
        aria-label="Demo"
        data-dn-theme-preview
        data-dn-theme="density-modern-light"
      >
        <ThemeGalleryPreview exampleIds={exampleIds} />
      </div>
    </ThemeGallerySelection>,
  );

  const preview = screen.getByRole("region", { name: "Demo" });
  const example = screen.getByText("Chat preview");
  expect(preview.dataset.dnTheme).toBe("density-acid-dark");

  fireEvent.click(screen.getByRole("button", { name: "Redmond 95" }));
  expect(window.location.pathname).toBe("/themes/");
  expect(window.location.search).toBe(
    "?theme=density-redmond-95&example=ai-chat-app",
  );
  expect(preview.dataset.dnTheme).toBe("density-redmond-95");

  fireEvent.click(screen.getByRole("button", { name: "Acid dark" }));
  expect(preview.dataset.dnTheme).toBe("density-acid-dark");
  expect(screen.getByRole("group", { name: "Light" })).toBeTruthy();
  expect(screen.getByRole("group", { name: "Dark" })).toBeTruthy();
  expect(screen.getByText("Chat preview")).toBe(example);
});

test("the caption links to the displayed theme", () => {
  window.history.replaceState(null, "", "/themes/?theme=density-acid-dark");
  render(
    <ThemeGallerySelection>
      <div data-dn-theme-preview data-dn-theme="density-modern-light" />
    </ThemeGallerySelection>,
  );

  const acidSource = screen.getByRole("link", {
    name: "View Acid dark CSS on GitHub",
  });
  expect(acidSource.closest("figcaption")).not.toBeNull();
  expect(acidSource.getAttribute("href")).toMatch(/\/density-acid-dark\.css$/);
  expect(acidSource.getAttribute("target")).toBe("_blank");
  expect(acidSource.getAttribute("rel")).toBe("noopener noreferrer");

  const nord = screen.getByRole("button", { name: "Nord light" });
  fireEvent(nord, new MouseEvent("pointerover", { bubbles: true }));
  expect(
    screen
      .getByRole("link", { name: "View Nord light CSS on GitHub" })
      .getAttribute("href"),
  ).toMatch(/\/density-nord-light\.css$/);
  fireEvent(nord, new MouseEvent("pointerout", { bubbles: true }));
  expect(
    screen.getByRole("link", { name: "View Acid dark CSS on GitHub" }),
  ).toBe(acidSource);
  expect(window.location.search).toBe("?theme=density-acid-dark");

  fireEvent.click(screen.getByRole("button", { name: "Redmond 95" }));
  expect(
    screen
      .getByRole("link", { name: "View Redmond 95 CSS on GitHub" })
      .getAttribute("href"),
  ).toMatch(/\/density-redmond-95\.css$/);
  expect(window.location.search).toBe("?theme=density-redmond-95");
});
