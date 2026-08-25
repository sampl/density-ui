import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Textarea } from "../../index";

describe("Textarea", () => {
  it("keeps Textarea controlled by React values", async () => {
    const user = userEvent.setup();
    const onTextareaChange = vi.fn();

    render(
      <>
        <label htmlFor="density-notes">Notes</label>
        <Textarea
          id="density-notes"
          value="First line"
          onChange={onTextareaChange}
        />
      </>,
    );

    const textarea = screen.getByRole("textbox", { name: "Notes" });

    expect((textarea as HTMLTextAreaElement).value).toBe("First line");
    expect(textarea.className).toContain("dn-base-ui-textarea");
    expect(textarea.hasAttribute("data-dn-typable")).toBe(true);
    expect(textarea.getAttribute("data-dn-radius")).toBe("sm");

    await user.type(textarea, " updated");

    expect(onTextareaChange).toHaveBeenCalled();
    expect((textarea as HTMLTextAreaElement).value).toBe("First line");
  });
});
