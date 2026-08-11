import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ContextMenu } from "./index";

describe("ContextMenu", () => {
  it("uses overlay presentation and compact padding on the popup by default", async () => {
    render(
      <ContextMenu
        trigger={<button type="button">Open context menu</button>}
        items={[{ id: "rename", label: "Rename" }]}
      />,
    );

    fireEvent.contextMenu(
      screen.getByRole("button", { name: "Open context menu" }),
    );

    const menu = await screen.findByRole("menu");
    expect(menu.getAttribute("data-dn-presentation")).toBe("overlay");
    expect(menu.getAttribute("data-dn-padding")).toBe("sm");
  });
});
