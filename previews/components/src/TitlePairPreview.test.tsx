import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ComponentPreview } from "./ComponentPreview";
import { getComponentPreviewVariantRows } from "./componentPreviewVariants";

const inlineComponents = [
  "alert",
  "heading",
  "toast",
  "timeline",
  "legend",
  "checkbox",
  "checkbox-group",
  "radio-group",
  "checkbox-cards",
  "radio-cards",
  "list",
];
const popupComponents = [
  "select",
  "combobox",
  "dropdown-menu",
  "context-menu",
  "command",
];

describe("title-pair previews", () => {
  it.each([...inlineComponents, ...popupComponents])(
    "provides both text orientations for %s",
    (id) => {
      const row = getComponentPreviewVariantRows(id).find(
        ({ label }) => label === "textOrientation",
      );
      expect(row?.values.map(({ props }) => props.textOrientation)).toEqual([
        "vertical",
        "horizontal",
      ]);
    },
  );

  it.each(inlineComponents)(
    "renders both title/subtitle orientations for %s",
    (id) => {
      render(<ComponentPreview id={id} />);
      const row = screen.getByLabelText("textOrientation");
      const instances = row.querySelector(".gallery-variant-values")!.children;
      expect(instances).toHaveLength(2);
      for (const [index, orientation] of ["vertical", "horizontal"].entries()) {
        const pairs = instances[index].querySelectorAll("[data-dn-title-pair]");
        expect(pairs.length).toBeGreaterThan(0);
        for (const pair of pairs) {
          expect(pair.getAttribute("data-dn-orientation")).toBe(orientation);
          expect(
            pair.querySelector("[data-dn-title-pair-title]")?.textContent,
          ).toBeTruthy();
          expect(
            pair.querySelector("[data-dn-title-pair-subtitle]")?.textContent,
          ).toBeTruthy();
        }
      }
    },
  );

  it.each(popupComponents)("keeps %s text pairs in popup rows", async (id) => {
    const user = userEvent.setup();
    render(<ComponentPreview id={id} />);
    const row = within(screen.getByLabelText("textOrientation"));
    const triggers = row.getAllByRole(
      id === "select" || id === "combobox" ? "combobox" : "button",
    );
    expect(triggers).toHaveLength(2);
    for (const [index, orientation] of ["vertical", "horizontal"].entries()) {
      expect(triggers[index].querySelector("[data-dn-title-pair]")).toBeNull();
      if (id === "context-menu") fireEvent.contextMenu(triggers[index]);
      else await user.click(triggers[index]);
      const popup = await screen.findByRole(
        id === "command" ? "dialog" : id.endsWith("menu") ? "menu" : "listbox",
      );
      const pairs = popup.querySelectorAll("[data-dn-title-pair]");
      expect(pairs.length).toBeGreaterThan(0);
      for (const pair of pairs) {
        expect(pair.getAttribute("data-dn-orientation")).toBe(orientation);
        expect(
          pair.querySelector("[data-dn-title-pair-subtitle]")?.textContent,
        ).toBeTruthy();
      }
      await user.keyboard("{Escape}");
    }
  });
});
