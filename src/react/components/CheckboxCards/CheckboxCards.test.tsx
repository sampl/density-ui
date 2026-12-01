import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckboxCards } from "./CheckboxCards";

describe("CheckboxCards", () => {
  it.each(["none", "sm", "md", "lg"] as const)(
    "scopes card padding to %s",
    (padding) => {
      render(
        <CheckboxCards
          items={[{ value: "one", title: "One" }]}
          padding={padding}
        />,
      );
      const card = screen.getByRole("checkbox");
      expect(
        card
          .closest(".dn-base-ui-choice-cards")
          ?.getAttribute("data-dn-padding"),
      ).toBe(padding);
      expect(card.hasAttribute("data-dn-padding")).toBe(false);
    },
  );
  it("selects rich content without an indicator and preserves disabled selections", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <CheckboxCards
        label="Workspace goals"
        hint="Choose any"
        items={[
          {
            value: "projects",
            content: (
              <div>
                <strong>Projects</strong>
                <p>Plan work</p>
              </div>
            ),
            "aria-label": "Projects",
            "aria-describedby": "project-detail",
          },
          { value: "disabled", title: "Disabled", disabled: true },
        ]}
        value={["disabled"]}
        onValueChange={onValueChange}
      />,
    );
    const card = screen.getByRole("checkbox", { name: "Projects" });
    expect(screen.getByRole("group", { name: "Workspace goals" })).toBeTruthy();
    expect(card.tagName).toBe("DIV");
    expect(card.querySelector(".dn-base-ui-checkbox-control")).toBeNull();
    expect(card.getAttribute("aria-describedby")).toContain("project-detail");
    expect(screen.getByText("Plan work")).toBeTruthy();
    await user.click(screen.getByRole("checkbox", { name: "Disabled" }));
    expect(onValueChange).not.toHaveBeenCalled();
    await user.tab();
    expect(document.activeElement).toBe(card);
    await user.keyboard("[Space]");
    expect(onValueChange).toHaveBeenCalledWith(
      ["disabled", "projects"],
      expect.any(Object),
    );
  });

  it("submits selected cards and keeps read-only cards unchanged", async () => {
    const user = userEvent.setup();
    function Example() {
      const [value, setValue] = useState(["saved"]);
      return (
        <form aria-label="Preferences">
          <CheckboxCards
            name="choices"
            value={value}
            onValueChange={setValue}
            showIndicator
            items={[
              { value: "saved", title: "Saved", readOnly: true },
              { value: "new", title: "New" },
            ]}
          />
        </form>
      );
    }
    render(<Example />);
    await user.click(screen.getByRole("checkbox", { name: "Saved" }));
    await user.click(screen.getByRole("checkbox", { name: "New" }));
    expect(
      new FormData(screen.getByRole("form") as HTMLFormElement).getAll(
        "choices",
      ),
    ).toEqual(["saved", "new"]);
    expect(
      screen
        .getByRole("checkbox", { name: "Saved" })
        .getAttribute("aria-checked"),
    ).toBe("true");
    expect(
      screen
        .getByRole("checkbox", { name: "New" })
        .querySelector(".dn-base-ui-checkbox-control"),
    ).toBeTruthy();
    await user.click(screen.getByRole("checkbox", { name: "New" }));
    expect(
      new FormData(screen.getByRole("form") as HTMLFormElement).getAll(
        "choices",
      ),
    ).toEqual(["saved"]);
  });

  it.each(["disabled", "readOnly"] as const)(
    "keeps shared %s state when an item sets false",
    async (state) => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <CheckboxCards
          {...{ [state]: true }}
          value={[]}
          onValueChange={onValueChange}
          items={[{ value: "option", title: "Option", [state]: false }]}
        />,
      );
      await user.click(screen.getByRole("checkbox", { name: "Option" }));
      expect(onValueChange).not.toHaveBeenCalled();
    },
  );

  it.each([1, 2, 3, 0, -2, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "lays out five cards using rows %s",
    (rows) => {
      render(
        <CheckboxCards
          rows={rows}
          size="xl"
          depth={-1}
          gap="lg"
          items={Array.from({ length: 5 }, (_, index) => ({
            value: String(index),
            title: String(index),
          }))}
        />,
      );
      const group = screen.getByRole("group");
      const validRows = Number.isInteger(rows) && rows > 0 ? rows : 1;
      expect(group.style.gridTemplateColumns).toBe(
        `repeat(${Math.ceil(5 / validRows)}, minmax(0, 1fr))`,
      );
      expect(group.getAttribute("data-dn-gap")).toBe("lg");
      expect(group.getAttribute("data-dn-size")).toBe("xl");
      expect(
        screen
          .getAllByRole("checkbox")
          .every((card) => card.getAttribute("data-dn-depth") === "-1"),
      ).toBe(true);
    },
  );

  it("renders an empty collection safely", () => {
    render(<CheckboxCards items={[]} />);
    expect(screen.getByRole("group").style.gridTemplateColumns).toBe(
      "repeat(1, minmax(0, 1fr))",
    );
  });
});
