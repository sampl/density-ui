// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import DawExample from "./digital-audio-workstation/DawExample";
import KanbanBoardExample from "./kanban-board/KanbanBoardExample";
import MapExplorerExample from "./map-explorer/MapExplorerExample";
import MarsRoverExample from "./mars-rover/MarsRoverExample";
import TransitOperationsExample from "./transit-operations/TransitOperationsExample";
import VideoEditorExample from "./video-editor/VideoEditorExample";

test.each([
  [
    DawExample,
    "digital-audio-workstation",
    "Resize track list",
    "tracks",
    "ArrowRight",
    336,
  ],
  [
    DawExample,
    "digital-audio-workstation",
    "Resize mixer",
    "mixer",
    "ArrowLeft",
    336,
  ],
  [
    VideoEditorExample,
    "video-editor",
    "Resize media browser",
    "media",
    "ArrowRight",
    336,
  ],
  [
    VideoEditorExample,
    "video-editor",
    "Resize media sidebar",
    "sidebar",
    "ArrowRight",
    336,
  ],
  [
    KanbanBoardExample,
    "kanban-board",
    "Resize project sidebar",
    "sidebar",
    "ArrowRight",
    336,
  ],
  [
    MapExplorerExample,
    "map-explorer",
    "Resize saved places",
    "saved-places",
    "ArrowLeft",
    304,
  ],
  [
    MarsRoverExample,
    "mars-rover",
    "Resize mission sidebar",
    "mission",
    "ArrowLeft",
    336,
  ],
  [
    TransitOperationsExample,
    "transit-operations",
    "Resize service alerts",
    "alerts",
    "ArrowLeft",
    336,
  ],
  [
    TransitOperationsExample,
    "transit-operations",
    "Resize train status table",
    "trains",
    "ArrowUp",
    336,
  ],
] as const)(
  "%s (%s) saves the pane size after using %s",
  async (Example, exampleId, label, boundary, key, expectedSize) => {
    const storageKey = `density-ui:example-pane-sizes:v1:${exampleId}`;
    try {
      const user = userEvent.setup();
      render(<Example />);
      const rail = screen.getByRole("separator", { name: label });
      const before = rail.previousElementSibling;
      const after = rail.nextElementSibling;
      const controlledId = rail.getAttribute("aria-controls");
      expect(controlledId).toBeTruthy();
      expect([before?.id, after?.id]).toContain(controlledId);
      const dimension =
        rail.getAttribute("aria-orientation") === "horizontal"
          ? "offsetHeight"
          : "offsetWidth";
      Object.defineProperty(before, dimension, {
        value: 800,
        configurable: true,
      });
      Object.defineProperty(after, dimension, {
        value: 800,
        configurable: true,
      });
      const controlled = document.getElementById(controlledId!);
      Object.defineProperty(controlled, dimension, {
        value: 320,
        configurable: true,
      });

      rail.focus();
      await user.keyboard(`{${key}}`);
      expect(
        rail.parentElement?.closest(`[style*="${expectedSize}px"]`),
      ).toBeTruthy();
      expect(JSON.parse(localStorage.getItem(storageKey) ?? "null")).toEqual({
        [boundary]: expectedSize,
      });
    } finally {
      localStorage.removeItem(storageKey);
    }
  },
);
