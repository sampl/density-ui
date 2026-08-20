import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Checkbox,
  CheckboxGroup,
  Combobox,
  Field,
  Input,
  Radio,
  Select,
  Slider,
  Switch,
  Textarea,
} from "../index";
import { densityItems } from "../test/componentFixtures";

const fieldStyles = readFileSync("./src/Field/Field.css", "utf8");

describe("field labels and hints", () => {
  it("centers horizontal field labels against their controls", () => {
    render(
      <Field label="Project code" orientation="horizontal">
        <Input value="BEA" onChange={() => {}} />
      </Field>,
    );

    const label = screen.getByText("Project code");

    expect(
      label
        .closest(".dn-base-ui-field")
        ?.getAttribute("data-dn-field-orientation"),
    ).toBe("horizontal");
    expect(fieldStyles).toMatch(
      /\[data-dn-field-orientation="horizontal"\][\s\S]*?>\s*\.dn-base-ui-field-label\s*\{[\s\S]*?padding-block-start:\s*calc\([\s\S]*?var\(--dn-size-current-height\)[\s\S]*?var\(--dn-size-step-down-line\)[\s\S]*?\/\s*2[\s\S]*?\);/,
    );
  });

  it("associates a generated field label and hint with its control", () => {
    render(
      <Field label="Project name" hint="Use the customer-facing name.">
        <Input value="Beacon" onChange={() => {}} />
      </Field>,
    );

    const input = screen.getByRole("textbox", { name: "Project name" });
    const label = screen.getByText("Project name");
    const hint = screen.getByText("Use the customer-facing name.");

    expect(input.id).toBeTruthy();
    expect(label.getAttribute("data-dn-presentation")).toBe("label");
    expect(label.hasAttribute("data-dn-size")).toBe(false);
    expect(label.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(label.getAttribute("for")).toBe(input.id);
    expect(hint.getAttribute("data-dn-presentation")).toBe("label");
    expect(hint.hasAttribute("data-dn-size")).toBe(false);
    expect(hint.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(input.getAttribute("aria-describedby")).toBe(hint.id);
  });

  it("preserves explicit control ids and omits describedby without a hint", () => {
    render(
      <Field label="Project code">
        <Input id="project-code" value="BEA" onChange={() => {}} />
      </Field>,
    );

    const input = screen.getByRole("textbox", { name: "Project code" });
    const label = screen.getByText("Project code");

    expect(input.id).toBe("project-code");
    expect(label.getAttribute("for")).toBe("project-code");
    expect(input.hasAttribute("aria-describedby")).toBe(false);
  });

  it("merges existing describedby ids with the generated hint id", () => {
    render(
      <>
        <span id="external-description">External description</span>
        <Field hint="Internal hint">
          <Input
            aria-describedby="external-description"
            value=""
            onChange={() => {}}
          />
        </Field>
      </>,
    );

    const input = screen.getByRole("textbox");
    const hint = screen.getByText("Internal hint");

    expect(input.getAttribute("aria-describedby")).toBe(
      `external-description ${hint.id}`,
    );
  });

  it("replaces a hint with an accessible error message and invalidates its control", () => {
    render(
      <Field
        hint="Use the customer-facing name."
        errorMessage="Name is required."
      >
        <Input value="" onChange={() => {}} />
      </Field>,
    );

    const input = screen.getByRole("textbox");
    const errorMessage = screen.getByRole("alert");

    expect(screen.queryByText("Use the customer-facing name.")).toBeNull();
    expect(errorMessage.textContent).toBe("Name is required.");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(errorMessage.id);
  });

  it("supports error messages on every built-in field control", () => {
    render(
      <>
        <Input errorMessage="Invalid input" value="" onChange={() => {}} />
        <Textarea
          errorMessage="Invalid textarea"
          value=""
          onChange={() => {}}
        />
        <Select
          errorMessage="Invalid select"
          items={densityItems}
          value="compact"
          onValueChange={() => {}}
        />
        <Combobox
          errorMessage="Invalid combobox"
          items={densityItems}
          value={null}
          onValueChange={() => {}}
        />
        <Checkbox errorMessage="Invalid checkbox" checked={false} />
        <Switch errorMessage="Invalid switch" checked={false} />
        <Slider
          errorMessage="Invalid slider"
          value={0}
          onValueChange={() => {}}
        />
        <CheckboxGroup
          errorMessage="Invalid checkbox group"
          items={densityItems}
          value={[]}
        />
        <Radio
          errorMessage="Invalid radio group"
          items={densityItems}
          value="compact"
          onValueChange={() => {}}
        />
      </>,
    );

    expect(screen.getAllByRole("alert")).toHaveLength(9);
    expect(screen.getAllByText(/^Invalid /)).toHaveLength(9);
    expect(
      screen.getAllByText(/^Invalid /)[0]?.closest(".dn-base-ui-field"),
    ).toBeTruthy();
  });

  it("adds label and hint props to built-in text, composite, boolean, and group controls", () => {
    render(
      <>
        <Input
          label="Client name"
          hint="Shown on invoices."
          value=""
          onChange={() => {}}
        />
        <Select
          label="Density mode"
          hint="Applies to the workspace."
          items={densityItems}
          value="compact"
          onValueChange={() => {}}
        />
        <Checkbox label="Archive setting" checked={false}>
          Include archived projects
        </Checkbox>
        <Radio
          label="Default density"
          items={densityItems}
          value="compact"
          onValueChange={() => {}}
        />
      </>,
    );

    expect(screen.getByRole("textbox", { name: "Client name" })).toBeTruthy();
    expect(screen.getByRole("combobox", { name: "Density mode" })).toBeTruthy();
    expect(
      screen.getByRole("checkbox", { name: "Archive setting" }).textContent,
    ).toContain("Include archived projects");
    expect(
      screen.getByRole("radiogroup", { name: "Default density" }),
    ).toBeTruthy();
    expect(screen.getByText("Shown on invoices.")).toBeTruthy();
    expect(screen.getByText("Applies to the workspace.")).toBeTruthy();
  });

  it("keeps unlabelled controls on their existing root elements", () => {
    render(
      <>
        <Input aria-label="Standalone input" value="" onChange={() => {}} />
        <Checkbox aria-label="Standalone checkbox" checked={false} />
        <Switch aria-label="Standalone switch" checked={false} />
        <CheckboxGroup
          aria-label="Standalone group"
          items={densityItems}
          value={[]}
        />
      </>,
    );

    expect(
      screen
        .getByRole("textbox", { name: "Standalone input" })
        .getAttribute("data-dn-presentation"),
    ).toBe("input");
    expect(
      screen
        .getByRole("checkbox", { name: "Standalone checkbox" })
        .hasAttribute("data-dn-presentation"),
    ).toBe(false);
    expect(
      screen
        .getByRole("switch", { name: "Standalone switch" })
        .hasAttribute("data-dn-presentation"),
    ).toBe(false);
    expect(
      screen.getByRole("group", { name: "Standalone group" }),
    ).toBeTruthy();
  });
});
