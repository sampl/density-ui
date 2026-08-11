import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./index";

describe("Dialog", () => {
  it("opens and closes Dialog through its public trigger and close controls", async () => {
      const user = userEvent.setup();

      render(
        <Dialog
          trigger="Open dialog"
          title="Edit project"
          description="Change project settings"
          actions={[{ label: "Save changes", "density-emphasis": "primary" }]}
        >
          Project settings form
        </Dialog>,
      );

      await user.click(screen.getByRole("button", { name: "Open dialog" }));

      const dialog = await screen.findByRole("dialog", {
        name: "Edit project",
      });
      expect(dialog.textContent).toContain("Change project settings");
      expect(dialog.textContent).toContain("Project settings form");
      expect(screen.getByRole("button", { name: "Save changes" })).toBeTruthy();

      await user.click(screen.getByRole("button", { name: "Save changes" }));

      await waitFor(() => {
        expect(screen.queryByRole("dialog", { name: "Edit project" })).toBeNull();
      });
    });
});
