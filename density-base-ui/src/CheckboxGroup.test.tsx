import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CheckboxGroup } from "./index";
import { densityItems } from "./test/componentFixtures";

describe("CheckboxGroup", () => {
  it("renders CheckboxGroup size and checkbox options", () => {
      render(
        <CheckboxGroup
          aria-label="Selectable phases"
          density-size="lg"
          items={densityItems}
          value={["compact"]}
        />,
      );

      const group = screen.getByRole("group", { name: "Selectable phases" });
      const compact = screen.getByRole("checkbox", { name: "Compact" });
      const disabled = screen.getByRole("checkbox", { name: "Disabled" });

      expect(group.getAttribute("data-dn-size")).toBe("lg");
      expect(compact.getAttribute("data-dn-size")).toBe("lg");
      expect(compact.hasAttribute("data-dn-presentation")).toBe(false);
      expect(
        screen.getByText("Compact").getAttribute("data-dn-presentation"),
      ).toBe("label");
      expect(compact.getAttribute("aria-checked")).toBe("true");
      expect(disabled.getAttribute("aria-disabled")).toBe("true");
    });
});
