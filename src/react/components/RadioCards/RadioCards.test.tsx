import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RadioCards } from "./RadioCards";

describe("RadioCards", () => {
  it.each(["none", "sm", "md", "lg"] as const)(
    "scopes card padding to %s",
    (padding) => {
      render(
        <RadioCards
          items={[{ value: "one", title: "One" }]}
          padding={padding}
        />,
      );
      const card = screen.getByRole("radio");
      expect(
        card
          .closest(".dn-base-ui-choice-cards")
          ?.getAttribute("data-dn-padding"),
      ).toBe(padding);
      expect(card.hasAttribute("data-dn-padding")).toBe(false);
    },
  );
  it.each(["disabled", "readOnly"] as const)(
    "keeps shared %s state when an item sets false",
    async (state) => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <RadioCards
          {...{ [state]: true }}
          value="first"
          onValueChange={onValueChange}
          items={[
            { value: "first", title: "First" },
            { value: "second", title: "Second", [state]: false },
          ]}
        />,
      );
      await user.click(screen.getByRole("radio", { name: "Second" }));
      expect(onValueChange).not.toHaveBeenCalled();
    },
  );

  it("uses sequential arrow navigation across a grid while skipping disabled cards", async () => {
    const user = userEvent.setup();
    function Example() {
      const [value, setValue] = useState<unknown>("first");
      return (
        <RadioCards
          label="Plan"
          value={value}
          onValueChange={setValue}
          rows={2}
          items={[
            {
              value: "first",
              content: (
                <div>
                  <strong>First</strong>
                  <p>Details</p>
                </div>
              ),
              "aria-label": "First",
            },
            { value: "disabled", title: "Disabled", disabled: true },
            { value: "last", title: "Last" },
          ]}
        />
      );
    }
    render(<Example />);
    const first = screen.getByRole("radio", { name: "First" });
    expect(first.tagName).toBe("DIV");
    expect(first.querySelector(".dn-base-ui-radio-control")).toBeNull();
    expect(
      screen.getByRole("radiogroup", { name: "Plan" }).style
        .gridTemplateColumns,
    ).toBe("repeat(2, minmax(0, 1fr))");
    await user.tab();
    expect(document.activeElement).toBe(first);
    await user.keyboard("[ArrowDown]");
    const last = screen.getByRole("radio", { name: "Last" });
    expect(document.activeElement).toBe(last);
    expect(last.getAttribute("aria-checked")).toBe("true");
  });

  it("preserves form submission, shared read-only state, indicator and field errors", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <form aria-label="Settings">
        <RadioCards
          label="Plan"
          hint="Pick one"
          errorMessage="Plan unavailable"
          name="plan"
          value="basic"
          onValueChange={onValueChange}
          readOnly
          showIndicator
          size="lg"
          depth={2}
          items={[
            { value: "basic", title: "Basic" },
            { value: "pro", title: "Pro" },
          ]}
        />
      </form>,
    );
    await user.click(screen.getByRole("radio", { name: "Pro" }));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(
      new FormData(screen.getByRole("form") as HTMLFormElement).get("plan"),
    ).toBe("basic");
    const basic = screen.getByRole("radio", { name: "Basic" });
    expect(basic.querySelector(".dn-base-ui-radio-control")).toBeTruthy();
    expect(basic.getAttribute("data-dn-depth")).toBe("2");
    expect(
      screen.getByRole("radiogroup").getAttribute("aria-describedby"),
    ).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe("Plan unavailable");
  });
});
