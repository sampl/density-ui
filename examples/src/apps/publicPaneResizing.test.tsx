// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import AiChatAppExample from "./ai-chat-app/AiChatAppExample";
import CompanyWikiExample from "./company-wiki/CompanyWikiExample";
import ContentDashboardExample from "./content-dashboard-cms/ContentDashboardExample";
import DesignEditorExample from "./design-editor/DesignEditorExample";
import EmployeeDirectoryExample from "./employee-directory/EmployeeDirectoryExample";
import StockTradingExample from "./stock-trading-tool/StockTradingExample";

// jsdom has no Web Animations API; ScrollArea queries active animations.
Object.defineProperty(HTMLElement.prototype, "getAnimations", {
  configurable: true,
  value: () => [],
});

test.each([
  [
    "employee-directory",
    EmployeeDirectoryExample,
    [["Resize employee profile", "profile", "after"]],
  ],
  [
    "company-wiki",
    CompanyWikiExample,
    [["Resize wiki sidebar", "sidebar", "before"]],
  ],
  [
    "stock-trading-tool",
    StockTradingExample,
    [["Resize watch list", "watch-list", "before"]],
  ],
  [
    "ai-chat-app",
    AiChatAppExample,
    [
      ["Resize chat sidebar", "sidebar", "before"],
      ["Resize notebook preview", "notebook", "after"],
    ],
  ],
  [
    "content-dashboard-cms",
    ContentDashboardExample,
    [
      ["Resize article list", "articles", "before"],
      ["Resize article preview", "preview", "after"],
    ],
  ],
  [
    "design-editor",
    DesignEditorExample,
    [
      ["Resize layers sidebar", "layers", "before"],
      ["Resize properties sidebar", "properties", "after"],
    ],
  ],
] as const)(
  "%s resizes and restores its pane widths",
  (exampleId, Example, dividers) => {
    const storageKey = `density-ui:example-pane-sizes:v1:${exampleId}`;
    window.localStorage.removeItem(storageKey);
    try {
      const { unmount } = render(<Example />);
      const sizes: Record<string, number> = {};
      for (const [label, pane, side] of dividers) {
        const rail = screen.getByRole("separator", { name: label });
        const controlled =
          side === "before"
            ? rail.previousElementSibling
            : rail.nextElementSibling;
        expect(
          document.getElementById(rail.getAttribute("aria-controls")!),
        ).toBe(controlled);
        Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
          value: 624,
          configurable: true,
        });
        Object.defineProperty(rail.nextElementSibling, "offsetWidth", {
          value: 624,
          configurable: true,
        });
        fireEvent.keyDown(rail, {
          key: side === "before" ? "ArrowRight" : "ArrowLeft",
        });
        expect(rail.parentElement?.getAttribute("style")).toContain("640px");
        sizes[pane] = 640;
      }
      expect(JSON.parse(window.localStorage.getItem(storageKey)!)).toEqual(
        sizes,
      );

      unmount();
      render(<Example />);
      for (const [label] of dividers) {
        expect(
          screen
            .getByRole("separator", { name: label })
            .parentElement?.getAttribute("style"),
        ).toContain("640px");
      }
    } finally {
      window.localStorage.removeItem(storageKey);
    }
  },
);
