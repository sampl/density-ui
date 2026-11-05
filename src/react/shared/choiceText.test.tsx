import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Checkbox,
  CheckboxGroup,
  RadioGroup,
  CheckboxCards,
  RadioCards,
  setDensityDebugMode,
} from "../index";
import { readFileSync } from "node:fs";
import type { ChoiceCardItem } from "./choiceCard";

const variants = [
  "Checkbox",
  "CheckboxGroup",
  "RadioGroup",
  "CheckboxCards",
  "RadioCards",
] as const;

function Choice({
  variant,
  subtitle,
  disabled = false,
  onChange = vi.fn(),
}: {
  variant: (typeof variants)[number];
  subtitle?: React.ReactNode;
  disabled?: boolean;
  onChange?: ReturnType<typeof vi.fn>;
}) {
  const items = [{ value: "option", label: "Option", subtitle, disabled }];
  switch (variant) {
    case "Checkbox":
      return (
        <Checkbox
          subtitle={subtitle}
          disabled={disabled}
          checked={false}
          onCheckedChange={onChange}
        >
          Option
        </Checkbox>
      );
    case "CheckboxGroup":
      return (
        <CheckboxGroup items={items} value={[]} onValueChange={onChange} />
      );
    case "RadioGroup":
      return <RadioGroup items={items} value="" onValueChange={onChange} />;
    case "CheckboxCards":
      return (
        <CheckboxCards
          items={[{ value: "option", title: "Option", subtitle, disabled }]}
          value={[]}
          onValueChange={onChange}
          showIndicator
        />
      );
    case "RadioCards":
      return (
        <RadioCards
          items={[{ value: "option", title: "Option", subtitle, disabled }]}
          value=""
          onValueChange={onChange}
          showIndicator
        />
      );
  }
}

describe.each(variants)("%s subtitles", (variant) => {
  const role = variant.startsWith("Radio") ? "radio" : "checkbox";

  it.each([undefined, "Supporting details"])(
    "uses title typography only for card main text with subtitle %s",
    (subtitle) => {
      render(<Choice variant={variant} subtitle={subtitle} />);
      expect(
        screen.getByText("Option").hasAttribute("data-dn-text-title"),
      ).toBe(variant.endsWith("Cards"));
      if (subtitle) {
        expect(
          screen.getByText(subtitle).hasAttribute("data-dn-text-title"),
        ).toBe(false);
      }
    },
  );

  it("keeps the main label alone when no subtitle is provided", () => {
    render(<Choice variant={variant} />);
    const control = screen.getByRole(role, { name: "Option" });
    expect(control.querySelector(".dn-base-ui-choice-subtitle")).toBeNull();
    expect(control.hasAttribute("data-dn-choice-has-subtitle")).toBe(false);
  });

  it("includes rich supporting text in the name and selects through its click target", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Choice
        variant={variant}
        subtitle={<strong>Supporting details</strong>}
        onChange={onChange}
      />,
    );
    const control = screen.getByRole(role, {
      name: "Option Supporting details",
    });
    expect(control.hasAttribute("subtitle")).toBe(false);
    expect(control.hasAttribute("data-dn-choice-has-subtitle")).toBe(true);
    await user.click(screen.getByText("Supporting details"));
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("keeps subtitle clicks disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Choice
        variant={variant}
        subtitle="Supporting details"
        disabled
        onChange={onChange}
      />,
    );
    await user.click(screen.getByText("Supporting details"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("retains keyboard selection with supporting text", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Choice
        variant={variant}
        subtitle="Supporting details"
        onChange={onChange}
      />,
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole(role, { name: "Option Supporting details" }),
    );
    await user.keyboard("[Space]");
    expect(onChange).toHaveBeenCalledOnce();
  });
});

it("uses shared stepped typography and debug foregrounds for supporting text", () => {
  const css = readFileSync("src/react/shared/choiceText.css", "utf8");
  expect(css).toContain("color: var(--dn-color-text-step-down)");
  expect(css).toContain("font-size: var(--dn-size-step-down-font)");
  expect(css).toContain("line-height: var(--dn-size-step-down-line)");
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
  try {
    render(<Choice variant="Checkbox" subtitle="Supporting details" />);
    const subtitle = screen.getByText("Supporting details");
    const normal = getComputedStyle(subtitle).color;
    setDensityDebugMode(true);
    expect(getComputedStyle(subtitle).color).toBe("var(--dn-color-debug)");
    setDensityDebugMode(false);
    expect(getComputedStyle(subtitle).color).toBe(normal);
  } finally {
    setDensityDebugMode(false);
    style.remove();
  }
});

describe.each([CheckboxCards, RadioCards])(
  "custom choice card content",
  (Cards) => {
    it("keeps a standard title when optional custom content is undefined", () => {
      render(
        <Cards
          items={[
            {
              value: "standard",
              title: "Standard title",
              subtitle: "Supporting details",
              content: undefined,
            },
          ]}
        />,
      );
      expect(
        screen.getByText("Standard title").hasAttribute("data-dn-text-title"),
      ).toBe(true);
      expect(screen.getByText("Supporting details")).toBeTruthy();
    });

    it("keeps null custom content in a neutral wrapper", () => {
      const { container } = render(
        <Cards items={[{ value: "empty", content: null }]} />,
      );
      expect(
        container.querySelector(".dn-base-ui-choice-card-content"),
      ).toBeTruthy();
      expect(container.querySelector("[data-dn-text-title]")).toBeNull();
      expect(container.querySelector("[data-dn-choice-has-title]")).toBeNull();
    });

    it("leaves custom typography and layout untouched", () => {
      render(
        <Cards
          showIndicator
          items={[
            {
              value: "custom",
              content: (
                <section data-testid="custom">
                  <span>Custom title</span>
                  <p>Custom details</p>
                </section>
              ),
            },
          ]}
        />,
      );
      const custom = screen.getByTestId("custom");
      expect(custom.parentElement?.className).toBe(
        "dn-base-ui-choice-card-content",
      );
      expect(custom.closest("[data-dn-text-title]")).toBeNull();
      expect(custom.closest("[data-dn-choice-has-title]")).toBeNull();
      expect(custom.closest("[content]")).toBeNull();
    });
  },
);

it("makes standard titles and custom content exclusive in card items", () => {
  expectTypeOf<{
    value: string;
    title: string;
    subtitle: string;
  }>().toMatchTypeOf<ChoiceCardItem>();
  expectTypeOf<{
    value: string;
    content: React.ReactNode;
  }>().toMatchTypeOf<ChoiceCardItem>();
  expectTypeOf<{
    value: string;
    title: string;
    content: React.ReactNode;
  }>().not.toMatchTypeOf<ChoiceCardItem>();
  expectTypeOf<{
    value: string;
    content: React.ReactNode;
    subtitle: string;
  }>().not.toMatchTypeOf<ChoiceCardItem>();
  expectTypeOf<{
    value: string;
    label: string;
  }>().not.toMatchTypeOf<ChoiceCardItem>();
});
