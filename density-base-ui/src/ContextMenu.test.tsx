import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ContextMenu } from "./index";

describe("ContextMenu", () => {
  it("uses compact padding on the popup by default", async () => {
    render(
      <ContextMenu
        trigger={<button type="button">Open context menu</button>}
        items={[{ id: "rename", label: "Rename" }]}
      />,
    );

    fireEvent.contextMenu(
      screen.getByRole("button", { name: "Open context menu" }),
    );

    expect((await screen.findByRole("menu")).getAttribute("data-dn-padding")).toBe(
      "sm",
    );
  });
});
