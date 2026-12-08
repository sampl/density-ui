import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Checkbox,
  CheckboxGroup,
  Combobox,
  Field,
  Input,
  NumberInput,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
  View,
} from "../../index";
import { densityItems } from "../../test/componentFixtures";

const fieldStyles = readFileSync(
  "./src/react/components/Field/Field.css",
  "utf8",
);

describe("field labels and hints", () => {
  it("lets nested input roots fit the control column beside horizontal labels", () => {
    render(
      <>
        <style>{fieldStyles}</style>
        <Field label="Position" orientation="horizontal">
          <NumberInput value={1440} onValueChange={() => {}} childrenEnd="px" />
        </Field>
        <Field label="Domain" orientation="horizontal">
          <Input value="density" readOnly childrenEnd=".com" />
        </Field>
      </>,
    );

    for (const label of ["Position", "Domain"]) {
      const wrapper = screen
        .getByLabelText(label)
        .closest(".dn-base-ui-field-control");
      expect(getComputedStyle(wrapper!).gridTemplateColumns).toBe(
        "minmax(0, 1fr)",
      );
    }
  });

  it("uses lower contrast for labels and hints and preserves destructive errors", () => {
    expect(fieldStyles).toMatch(
      /\.dn-base-ui-field\s*\{[^}]*--dn-color-text-current: var\(--dn-color-text\);[^}]*--dn-color-text-step-down: var\(--dn-color-text-secondary\);/s,
    );
    expect(fieldStyles).toMatch(
      /\.dn-base-ui-field-label\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
    expect(fieldStyles).toMatch(
      /\.dn-base-ui-field-hint\s*\{[^}]*color: var\(--dn-color-text-tertiary\);/s,
    );
    expect(fieldStyles).toMatch(
      /\.dn-base-ui-field-hint\[role="alert"\]\s*\{[^}]*color: var\(--dn-color-red-foreground\);/s,
    );
  });

  it("keeps invalid focused controls to one error-colored perimeter", () => {
    expect(fieldStyles).toMatch(
      /\.dn-base-ui-field \[data-dn-clickable\]\[aria-invalid="true"\]:focus-visible,\s*\.dn-base-ui-field \[data-dn-typable\]\[aria-invalid="true"\]:focus-visible\s*\{[^}]*border-color: transparent;[^}]*outline-color: var\(--dn-color-red-foreground\);/s,
    );
  });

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
    expect(label.hasAttribute("data-dn-size")).toBe(false);
    expect(label.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(label.getAttribute("for")).toBe(input.id);
    expect(hint.hasAttribute("data-dn-size")).toBe(false);
    expect(hint.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(input.getAttribute("aria-describedby")).toBe(hint.id);
  });

  it("inherits an ancestor size when no Field size is specified", () => {
    render(
      <View size="lg">
        <Field label="Project" hint="Shared size scope">
          <Input value="Beacon" readOnly />
        </Field>
      </View>,
    );
    const input = screen.getByRole("textbox", { name: "Project" });
    const field = input.closest(".dn-base-ui-field");
    expect(field?.hasAttribute("data-dn-size")).toBe(false);
    expect(input.hasAttribute("data-dn-size")).toBe(false);
    expect(input.closest("[data-dn-size]")?.getAttribute("data-dn-size")).toBe(
      "lg",
    );
  });

  it.each(["sm", "md", "lg"] as const)(
    "establishes a %s scope for unsized text and controls",
    (size) => {
      render(
        <>
          <Field label="Project" hint="Workspace project" size={size}>
            <Input value="Beacon" readOnly />
          </Field>
          <Field label="Density" size={size}>
            <Select items={densityItems} value="compact" />
          </Field>
          <Field label="Notifications" size={size}>
            <Switch checked={false} />
          </Field>
        </>,
      );
      for (const [role, name] of [
        ["textbox", "Project"],
        ["combobox", "Density"],
        ["switch", "Notifications"],
      ]) {
        const control = screen.getByRole(role, { name });
        const field = control.closest(".dn-base-ui-field");
        expect(field?.getAttribute("data-dn-size")).toBe(size);
        expect(control.hasAttribute("data-dn-size")).toBe(false);
        expect(control.closest("[data-dn-size]")).toBe(field);
        expect(screen.getByText(name).closest("[data-dn-size]")).toBe(field);
      }
      const input = screen.getByRole("textbox", { name: "Project" });
      const hint = screen.getByText("Workspace project");
      expect(hint.closest("[data-dn-size]")).toBe(
        input.closest(".dn-base-ui-field"),
      );
      expect(input.getAttribute("aria-describedby")).toBe(hint.id);
    },
  );

  it("preserves an explicit child size while the label and error use Field scope", () => {
    render(
      <Field label="Project" errorMessage="Project is required." size="lg">
        <Input value="" readOnly size="sm" />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Project" });
    const field = input.closest(".dn-base-ui-field");
    expect(field?.getAttribute("data-dn-size")).toBe("lg");
    expect(input.getAttribute("data-dn-size")).toBe("sm");
    expect(screen.getByText("Project").closest("[data-dn-size]")).toBe(field);
    const error = screen.getByRole("alert");
    expect(error.closest("[data-dn-size]")).toBe(field);
    expect(input.getAttribute("aria-describedby")).toBe(error.id);
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });

  it("defaults to start alignment without changing field associations", () => {
    render(
      <Field label="Project" orientation="horizontal">
        <Input value="Beacon" readOnly />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Project" });
    expect(
      input
        .closest(".dn-base-ui-field")
        ?.getAttribute("data-dn-field-control-align"),
    ).toBe("start");
    expect(screen.getByText("Project").getAttribute("for")).toBe(input.id);
  });

  it("supports end alignment while preserving label-side hint associations", () => {
    render(
      <Field
        label="Notifications"
        hint="Keep up with important changes to your workspace."
        orientation="horizontal"
        hintPlacement="label"
        controlAlign="end"
      >
        <Switch checked={false} />
      </Field>,
    );
    const control = screen.getByRole("switch", { name: "Notifications" });
    const hint = screen.getByText(
      "Keep up with important changes to your workspace.",
    );
    expect(
      control
        .closest(".dn-base-ui-field")
        ?.getAttribute("data-dn-field-control-align"),
    ).toBe("end");
    expect(control.getAttribute("aria-describedby")).toBe(hint.id);
    expect(
      screen.getByText("Notifications").parentElement?.contains(hint),
    ).toBe(true);
  });

  it("keeps end-aligned errors below controls and accepts alignment on vertical fields", () => {
    render(
      <>
        <Field
          label="Project"
          errorMessage="A project name is required."
          orientation="horizontal"
          controlAlign="end"
        >
          <Input value="" readOnly />
        </Field>
        <Field label="Region" controlAlign="end">
          <Input value="US" readOnly />
        </Field>
      </>,
    );
    const input = screen.getByRole("textbox", { name: "Project" });
    const error = screen.getByRole("alert");
    expect(input.parentElement?.contains(error)).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(error.id);
    expect(
      screen
        .getByRole("textbox", { name: "Region" })
        .closest(".dn-base-ui-field")
        ?.getAttribute("data-dn-field-orientation"),
    ).toBe("vertical");
  });

  it("keeps hints under the control by default", () => {
    render(
      <Field
        label="Language"
        hint="Used throughout your workspace."
        orientation="horizontal"
      >
        <Input value="English" readOnly />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Language" });
    const hint = screen.getByText("Used throughout your workspace.");
    expect(input.parentElement?.contains(hint)).toBe(true);
    expect(input.getAttribute("aria-describedby")).toBe(hint.id);
  });

  it("places horizontal hints beside the control under their label", () => {
    render(
      <Field
        label="Language"
        hint="Used throughout your workspace."
        orientation="horizontal"
        hintPlacement="label"
      >
        <Input
          aria-describedby="external-description"
          value="English"
          readOnly
        />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Language" });
    const label = screen.getByText("Language");
    const hint = screen.getByText("Used throughout your workspace.");
    expect(label.parentElement?.contains(hint)).toBe(true);
    expect(label.parentElement?.contains(input)).toBe(false);
    expect(label.getAttribute("for")).toBe(input.id);
    expect(input.getAttribute("aria-describedby")).toBe(
      `external-description ${hint.id}`,
    );
  });

  it("keeps errors with the control when hints use the label side", () => {
    render(
      <Field
        label="Language"
        hint="Used throughout your workspace."
        errorMessage="Choose a language."
        orientation="horizontal"
        hintPlacement="label"
      >
        <Input value="" readOnly />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Language" });
    const error = screen.getByRole("alert");
    expect(screen.queryByText("Used throughout your workspace.")).toBeNull();
    expect(input.parentElement?.contains(error)).toBe(true);
    expect(input.getAttribute("aria-describedby")).toBe(error.id);
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });

  it("keeps vertical and unlabelled hints with the control", () => {
    render(
      <>
        <Field label="Language" hint="Vertical hint" hintPlacement="label">
          <Input value="English" readOnly />
        </Field>
        <Field
          hint="Unlabelled hint"
          orientation="horizontal"
          hintPlacement="label"
        >
          <Input aria-label="Region" value="US" readOnly />
        </Field>
      </>,
    );
    expect(
      screen
        .getByRole("textbox", { name: "Language" })
        .parentElement?.contains(screen.getByText("Vertical hint")),
    ).toBe(true);
    expect(
      screen
        .getByRole("textbox", { name: "Region" })
        .parentElement?.contains(screen.getByText("Unlabelled hint")),
    ).toBe(true);
  });

  it("associates label-side hints with explicit select and switch controls", () => {
    render(
      <>
        <Field
          label="Density"
          hint="Select hint"
          orientation="horizontal"
          hintPlacement="label"
        >
          <Select items={densityItems} value="compact" />
        </Field>
        <Field
          label="Notifications"
          hint="Switch hint"
          orientation="horizontal"
          hintPlacement="label"
        >
          <Switch checked={false} />
        </Field>
      </>,
    );
    for (const [role, name, text] of [
      ["combobox", "Density", "Select hint"],
      ["switch", "Notifications", "Switch hint"],
    ]) {
      const control = screen.getByRole(role, { name });
      const hint = screen.getByText(text);
      expect(control.getAttribute("aria-describedby")).toBe(hint.id);
      expect(screen.getByText(name).parentElement?.contains(hint)).toBe(true);
    }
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
        <RadioGroup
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
        <Checkbox
          label="Archive setting"
          checked={false}
          title={<>Include archived projects</>}
        />
        <RadioGroup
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
        .getByRole("checkbox", { name: "Standalone checkbox" })
        .hasAttribute("data-dn-clickable"),
    ).toBe(false);
    expect(
      screen
        .getByRole("switch", { name: "Standalone switch" })
        .hasAttribute("data-dn-clickable"),
    ).toBe(false);
    expect(
      screen.getByRole("group", { name: "Standalone group" }),
    ).toBeTruthy();
  });
});
