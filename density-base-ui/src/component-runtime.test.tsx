import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import {
  Accordion,
  AlertDialog,
  Button,
  Checkbox,
  Combobox,
  Dialog,
  Input,
  Item,
  PageTabs,
  Panel,
  Select,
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
    expect(checkbox.getAttribute("data-dn-presentation")).toBe("button");
    expect(switchControl.getAttribute("aria-checked")).toBe("false");
    expect(switchControl.getAttribute("data-dn-presentation")).toBe("button");

    await user.click(checkbox);
    await user.click(switchControl);

    expect(onCheckboxChange).toHaveBeenCalledTimes(1);
    expect(onSwitchChange).toHaveBeenCalledTimes(1);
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
