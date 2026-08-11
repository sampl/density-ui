import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusBar } from "./index";

describe("StatusBar", () => {
  it("renders StatusBar Density layout contracts", () => {
    render(
      <StatusBar childrenStart="Ready" childrenEnd="Synced">
        Editing
      </StatusBar>,
    );

    const statusBar = screen.getByText("Editing").closest("[data-dn-level]");
    expect(statusBar?.getAttribute("data-dn-level")).toBe("3");
    expect(statusBar?.getAttribute("data-dn-size")).toBe("sm");
    expect(screen.getByText("Ready")).toBeTruthy();
    expect(screen.getByText("Synced")).toBeTruthy();
  });
});
