import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import {
  Accordion,
  AlertDialog,
  Button,
  Checkbox,
  CheckboxGroup,
  Combobox,
  Dialog,
  Field,
  Input,
  Item,
  PageTabs,
  Panel,
  Radio,
  RadioGroup,
  Select,
  Slider,
  StatusBar,
  Switch,
  Tabs,
  Textarea,
  Toolbar,
  Tree,
  VerticalGlobalNav,
} from "./index";

const densityItems = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "disabled", label: "Disabled", disabled: true },
];

describe("basic controls", () => {
  it("renders Button with Density attributes and click behavior", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button density-emphasis="primary" density-size="sm" onClick={onClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("data-dn-presentation")).toBe("button");
    expect(button.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(button.getAttribute("data-dn-size")).toBe("sm");

    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders Item with title, subtitle, slots, and Density attributes", () => {
    render(
      <Item
        title="Database cluster"
        subtitle="Primary region"
        childrenStart={<span aria-label="Start slot">S</span>}
        childrenEnd={<span aria-label="End slot">E</span>}
        density-emphasis="primary"
        density-size="lg"
      />,
    );

    const item = screen.getByRole("button", {
      name: "Start slot Database cluster Primary region End slot",
    });
    expect(item.getAttribute("data-dn-presentation")).toBe("button");
    expect(item.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(item.getAttribute("data-dn-size")).toBe("lg");
    expect(
      screen.getByText("Database cluster").getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(screen.getByText("Database cluster").getAttribute("data-dn-size")).toBe(
      "lg",
    );
    expect(
      screen.getByText("Primary region").getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(screen.getByText("Primary region").getAttribute("data-dn-size")).toBe(
      "md",
    );
  });

  it("renders Item subtitle one Density size smaller than the Item size", () => {
    const expectedSubtitleSizeBySize = {
      "2xs": "2xs",
      xs: "2xs",
      sm: "xs",
      md: "sm",
      lg: "md",
      xl: "lg",
      "2xl": "xl",
      "3xl": "2xl",
    } as const;

    render(
      <>
        {Object.keys(expectedSubtitleSizeBySize).map((size) => (
          <Item
            key={size}
            title={`${size} title`}
            subtitle={`${size} subtitle`}
            density-size={size as keyof typeof expectedSubtitleSizeBySize}
          />
        ))}
      </>,
    );

    for (const [size, expectedSubtitleSize] of Object.entries(
      expectedSubtitleSizeBySize,
    )) {
      expect(screen.getByText(`${size} title`).getAttribute("data-dn-size")).toBe(
        size,
      );
      expect(
        screen.getByText(`${size} subtitle`).getAttribute("data-dn-size"),
      ).toBe(expectedSubtitleSize);
    }
  });

  it("keeps Input and Textarea controlled by React values", async () => {
    const onInputChange = vi.fn();
    const onTextareaChange = vi.fn();
    const user = userEvent.setup();

    render(
      <>
        <label htmlFor="density-name">Name</label>
        <Input
          id="density-name"
          value="Ada"
          onChange={onInputChange}
          density-size="lg"
        />
        <label htmlFor="density-notes">Notes</label>
        <Textarea
          id="density-notes"
          value="First line"
          onChange={onTextareaChange}
        />
      </>,
    );

    const input = screen.getByRole("textbox", { name: "Name" });
    const textarea = screen.getByRole("textbox", { name: "Notes" });
    expect((input as HTMLInputElement).value).toBe("Ada");
    expect(input.getAttribute("data-dn-presentation")).toBe("input");
    expect(input.getAttribute("data-dn-size")).toBe("lg");
    expect((textarea as HTMLTextAreaElement).value).toBe("First line");
    expect(textarea.getAttribute("data-dn-presentation")).toBe("input");

    await user.type(input, " Lovelace");
    await user.type(textarea, " updated");

    expect(onInputChange).toHaveBeenCalled();
    expect(onTextareaChange).toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("Ada");
    expect((textarea as HTMLTextAreaElement).value).toBe("First line");
  });

  it("renders controlled Checkbox and Switch states", async () => {
    const onCheckboxChange = vi.fn();
    const onSwitchChange = vi.fn();
    const user = userEvent.setup();

    render(
      <>
        <Checkbox
          checked={true}
          label="Enable review"
          onCheckedChange={onCheckboxChange}
        />
        <Switch
          checked={false}
          label="Publish"
          onCheckedChange={onSwitchChange}
        />
      </>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: /Enable review/,
    });
    const switchControl = screen.getByRole("switch", { name: "Publish" });
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    expect(checkbox.hasAttribute("data-dn-presentation")).toBe(false);
    expect(
      checkbox.querySelector(".dn-base-ui-checkbox-control"),
    ).toBeTruthy();
    expect(switchControl.getAttribute("aria-checked")).toBe("false");
    expect(switchControl.hasAttribute("data-dn-presentation")).toBe(false);
    expect(
      switchControl.querySelector(".dn-base-ui-switch-track"),
    ).toBeTruthy();
    expect(
      switchControl.querySelector(".dn-base-ui-switch-thumb"),
    ).toBeTruthy();

    await user.click(checkbox);
    await user.click(switchControl);

    expect(onCheckboxChange).toHaveBeenCalledTimes(1);
    expect(onSwitchChange).toHaveBeenCalledTimes(1);
  });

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
    expect(compact.getAttribute("aria-checked")).toBe("true");
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
  });

  it("renders RadioGroup size, radio controls, and controlled changes", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <RadioGroup
        aria-label="Default density"
        density-size="sm"
        items={densityItems}
        value="compact"
        onValueChange={onValueChange}
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Default density" });
    const compact = screen.getByRole("radio", { name: "Compact" });
    const comfortable = screen.getByRole("radio", { name: "Comfortable" });

    expect(group.getAttribute("data-dn-size")).toBe("sm");
    expect(compact.getAttribute("data-dn-size")).toBe("sm");
    expect(compact.hasAttribute("data-dn-presentation")).toBe(false);
    expect(
      compact.querySelector(".dn-base-ui-radio-control"),
    ).toBeTruthy();
    expect(
      comfortable.querySelector(".dn-base-ui-radio-control"),
    ).toBeTruthy();
    expect(compact.getAttribute("aria-checked")).toBe("true");

    await user.click(comfortable);

    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.any(Object),
    );
  });

  it("keeps Radio as a compatibility alias for RadioGroup", () => {
    render(
      <Radio
        aria-label="Alias density"
        items={densityItems}
        value="comfortable"
        onValueChange={() => {}}
      />,
    );

    expect(screen.getByRole("radiogroup", { name: "Alias density" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Comfortable" })).toBeTruthy();
  });

  it("renders Slider label, value, and styled anatomy", () => {
    render(
      <Slider
        density-size="lg"
        label="Zoom"
        max={100}
        min={0}
        showValue
        value={55}
        onValueChange={() => {}}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Zoom" });
    const root = slider.closest(".dn-base-ui-slider");

    expect(root?.getAttribute("data-dn-size")).toBe("lg");
    expect(root?.querySelector(".dn-base-ui-slider-value")).toBeTruthy();
    expect(root?.querySelector(".dn-base-ui-slider-track")).toBeTruthy();
    expect(root?.querySelector(".dn-base-ui-slider-indicator")).toBeTruthy();
    expect(root?.querySelector(".dn-base-ui-slider-thumb")).toBeTruthy();
  });
});

describe("field labels and hints", () => {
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
    expect(label.getAttribute("data-dn-size")).toBe("sm");
    expect(label.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(label.getAttribute("for")).toBe(input.id);
    expect(hint.getAttribute("data-dn-presentation")).toBe("label");
    expect(hint.getAttribute("data-dn-size")).toBe("sm");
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
    expect(
      screen.getByRole("combobox", { name: "Density mode" }),
    ).toBeTruthy();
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
    expect(screen.getByRole("group", { name: "Standalone group" })).toBeTruthy();
  });
});

describe("layout components", () => {
  it("renders Panel, Toolbar, and StatusBar Density layout contracts", () => {
    render(
      <>
        <Panel border direction="row" layer={2} size="xl">
          Panel body
        </Panel>
        <Toolbar childrenStart="Left tools" childrenEnd="Right tools">
          Middle tools
        </Toolbar>
        <StatusBar childrenStart="Ready" childrenEnd="Synced">
          Editing
        </StatusBar>
      </>,
    );

    const panel = screen.getByText("Panel body");
    expect(panel.getAttribute("data-dn-level")).toBe("2");
    expect(panel.getAttribute("data-dn-size")).toBe("xl");
    expect(panel.style.flexDirection).toBe("row");
    expect(panel.style.outline).toContain("1px");

    const toolbar = screen.getByText("Middle tools").parentElement;
    expect(toolbar?.getAttribute("data-dn-level")).toBe("3");
    expect(toolbar?.getAttribute("data-dn-size")).toBe("lg");
    expect(screen.getByText("Left tools")).toBeTruthy();
    expect(screen.getByText("Right tools")).toBeTruthy();

    const statusBar = screen.getByText("Editing").parentElement;
    expect(statusBar?.getAttribute("data-dn-level")).toBe("3");
    expect(statusBar?.getAttribute("data-dn-size")).toBe("sm");
    expect(screen.getByText("Ready")).toBeTruthy();
    expect(screen.getByText("Synced")).toBeTruthy();
  });
});

describe("overlay components", () => {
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

  it("opens and closes AlertDialog through cancel action", async () => {
    const user = userEvent.setup();

    render(
      <AlertDialog
        trigger="Delete"
        title="Delete project"
        description="This cannot be undone"
        actions={[{ label: "Delete forever", "density-emphasis": "primary" }]}
        cancelLabel="Keep project"
      >
        Confirm destructive action
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Delete" }));

    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete project",
    });
    expect(dialog.textContent).toContain("This cannot be undone");
    expect(dialog.textContent).toContain("Confirm destructive action");

    await user.click(screen.getByRole("button", { name: "Delete forever" }));

    await waitFor(() => {
      expect(
        screen.queryByRole("alertdialog", { name: "Delete project" }),
      ).toBeNull();
    });
  });
});

describe("collection components", () => {
  it("renders Select value and calls onValueChange for enabled options", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Select
        items={densityItems}
        value="compact"
        onValueChange={onValueChange}
        triggerLabel="Density"
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.textContent).toContain("Density");
    expect(trigger.textContent).toContain("compact");
    expect(trigger.getAttribute("data-dn-presentation")).toBe("button");

    await user.click(trigger);
    const comfortableOption = await screen.findByRole("option", {
      name: "Comfortable",
    });
    expect(comfortableOption.getAttribute("data-dn-presentation")).toBe(
      "button",
    );

    await user.click(comfortableOption);

    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.objectContaining({ reason: "item-press" }),
    );

    await user.click(trigger);
    const disabledOption = await screen.findByRole("option", { name: "Disabled" });
    expect(disabledOption.getAttribute("aria-disabled")).toBe("true");

    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("filters Combobox options and calls onValueChange for an enabled option", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Combobox
        items={densityItems}
        placeholder="Pick density"
        value=""
        onValueChange={onValueChange}
        emptyLabel="No density found"
      />,
    );

    const input = screen.getByRole("combobox");
    expect(input.getAttribute("placeholder")).toBe("Pick density");

    await user.type(input, "comfort");
    const comfortableOption = await screen.findByRole("option", {
      name: "Comfortable",
    });
    expect(comfortableOption.getAttribute("data-dn-presentation")).toBe(
      "button",
    );

    await user.click(comfortableOption);

    expect(onValueChange).toHaveBeenCalledWith(
      { label: "Comfortable", value: "comfortable" },
      expect.objectContaining({ reason: "item-press" }),
    );

    await user.clear(input);
    await user.type(input, "missing");

    expect(await screen.findByText("No density found")).toBeTruthy();
  });

  it("keeps Tabs controlled and reports tab changes", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Tabs
        value="overview"
        onValueChange={onValueChange}
        density-emphasis="primary"
        items={[
          { id: "overview", label: "Overview", content: "Overview panel" },
          { id: "activity", label: "Activity", content: "Activity panel" },
        ]}
      />,
    );

    const overview = screen.getByRole("tab", { name: "Overview" });
    const activity = screen.getByRole("tab", { name: "Activity" });
    expect(overview.getAttribute("aria-selected")).toBe("true");
    expect(overview.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(overview.getAttribute("data-dn-presentation")).toBe("button");
    expect(activity.getAttribute("data-dn-emphasis")).toBe("ghost");
    expect(screen.getByText("Overview panel")).toBeTruthy();

    await user.click(activity);

    expect(onValueChange).toHaveBeenCalledWith(
      "activity",
      expect.objectContaining({ reason: "none" }),
    );
    expect(screen.queryByText("Activity panel")).toBeNull();
  });

  it("expands Accordion items through Item-backed triggers", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        items={[
          {
            id: "usage",
            label: "Usage",
            content: "Usage panel",
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Usage" });
    expect(trigger.getAttribute("data-dn-presentation")).toBe("button");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Usage panel")).toBeTruthy();
  });

  it("renders Tree branches and respects active, disabled, and selectable rows", async () => {
    const onSelect = vi.fn();
    const onDisabledSelect = vi.fn();
    const user = userEvent.setup();

    render(
      <Tree
        items={[
          {
            id: "root",
            label: "Workspace",
            children: [
              { id: "active", label: "Active page", active: true, onSelect },
              {
                id: "disabled",
                label: "Disabled page",
                disabled: true,
                onSelect: onDisabledSelect,
              },
            ],
          },
        ]}
      />,
    );

    const branch = screen.getByRole("button", { name: "Workspace" });
    expect(branch.getAttribute("aria-expanded")).toBe("false");
    expect(branch.getAttribute("data-dn-presentation")).toBe("button");

    await user.click(branch);

    const activePage = await screen.findByRole("button", {
      name: "Active page",
    });
    const disabledPage = screen.getByRole("button", { name: "Disabled page" });
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    expect(activePage.getAttribute("aria-current")).toBe("page");
    expect(activePage.getAttribute("data-selected")).toBe("");
    expect(activePage.getAttribute("data-dn-tree-level")).toBe("1");
    expect(disabledPage.hasAttribute("disabled")).toBe(true);

    await user.click(activePage);
    await user.click(disabledPage);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onDisabledSelect).not.toHaveBeenCalled();
  });
});

describe("navigation components", () => {
  it("keeps PageTabs active state controlled and ignores disabled tabs", async () => {
    const onActiveIdChange = vi.fn();
    const user = userEvent.setup();

    render(
      <PageTabs
        activeId="draft"
        onActiveIdChange={onActiveIdChange}
        items={[
          { id: "draft", label: "Draft" },
          { id: "preview", label: "Preview" },
          { id: "locked", label: "Locked", disabled: true },
        ]}
      />,
    );

    const draft = screen.getByRole("tab", { name: "Draft" });
    const preview = screen.getByRole("tab", { name: "Preview" });
    const locked = screen.getByRole("tab", { name: "Locked" });
    expect(screen.getByRole("tablist")).toBeTruthy();
    expect(draft.getAttribute("aria-selected")).toBe("true");
    expect(draft.getAttribute("data-dn-active")).toBe("");
    expect(locked.hasAttribute("disabled")).toBe(true);

    await user.click(preview);
    await user.click(locked);

    expect(onActiveIdChange).toHaveBeenCalledWith("preview");
    expect(onActiveIdChange).toHaveBeenCalledTimes(1);
  });

  it("keeps VerticalGlobalNav active state controlled and ignores disabled items", async () => {
    const onActiveIdChange = vi.fn();
    const user = userEvent.setup();

    render(
      <VerticalGlobalNav
        activeId="home"
        onActiveIdChange={onActiveIdChange}
        items={[
          { id: "home", label: "Home", icon: <span aria-hidden>H</span> },
          { id: "docs", label: "Docs", icon: <span aria-hidden>D</span> },
          {
            id: "admin",
            label: "Admin",
            icon: <span aria-hidden>A</span>,
            disabled: true,
          },
        ]}
      />,
    );

    const home = screen.getByRole("button", { name: "Home" });
    const docs = screen.getByRole("button", { name: "Docs" });
    const admin = screen.getByRole("button", { name: "Admin" });
    expect(screen.getByRole("navigation")).toBeTruthy();
    expect(home.getAttribute("aria-current")).toBe("page");
    expect(home.getAttribute("data-dn-active")).toBe("");
    expect(admin.hasAttribute("disabled")).toBe(true);

    await user.click(docs);
    await user.click(admin);

    expect(onActiveIdChange).toHaveBeenCalledWith("docs");
    expect(onActiveIdChange).toHaveBeenCalledTimes(1);
  });
});

describe.todo("Drawer", () => {
  it("opens from its trigger, renders title/body/actions, and closes from its close control");
});
