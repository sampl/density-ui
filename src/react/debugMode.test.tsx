import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Avatar } from "./components/Avatar/Avatar";
import { Badge } from "./components/Badge/Badge";
import { ChatInput } from "./components/ChatInput/ChatInput";
import { Checkbox } from "./components/Checkbox/Checkbox";
import { Combobox } from "./components/Combobox/Combobox";
import { Command } from "./components/Command/Command";
import { ContextMenu } from "./components/ContextMenu/ContextMenu";
import { Heading } from "./components/Heading/Heading";
import { Input } from "./components/Input/Input";
import { MapCompass } from "./components/MapCompass/MapCompass";
import { MapScale } from "./components/MapScale/MapScale";
import { Progress } from "./components/Progress/Progress";
import { ResizeRail } from "./components/ResizeRail/ResizeRail";
import { Select } from "./components/Select/Select";
import { Slider } from "./components/Slider/Slider";
import { Spinner } from "./components/Spinner/Spinner";
import { Switch } from "./components/Switch/Switch";
import { Textarea } from "./components/Textarea/Textarea";
import { Tree } from "./components/Tree/Tree";
import { View } from "./components/View/View";
import { setDensityDebugMode } from "./debugMode";

test("debug mode highlights unstyled badges and border-only views", () => {
  const styles = document.createElement("style");
  styles.textContent = [
    "src/core/styles/internal.css",
    "src/core/styles/debug.css",
    "src/react/components/Badge/Badge.css",
  ]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    render(
      <View aria-label="Bordered view" border="border">
        <Badge>Draft badge</Badge>
      </View>,
    );
    const badge = screen.getByText("Draft badge");
    const view = screen.getByLabelText("Bordered view");
    const debugColor = "var(--dn-color-debug)";

    expect(getComputedStyle(badge).color).not.toBe(debugColor);
    expect(getComputedStyle(view).outlineColor).not.toBe(debugColor);

    setDensityDebugMode(true);

    expect(getComputedStyle(badge).color).toBe(debugColor);
    expect(getComputedStyle(view).outlineColor).toBe(debugColor);
    expect(getComputedStyle(view).color).not.toBe(debugColor);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode highlights supporting menu text and separators", async () => {
  const styles = document.createElement("style");
  styles.textContent = [
    "src/react/components/Combobox/Combobox.css",
    "src/react/components/Command/Command.css",
    "src/react/components/ContextMenu/ContextMenu.css",
  ]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    setDensityDebugMode(true);
    const debugColor = "var(--dn-color-debug)";
    const combobox = render(
      <Combobox items={[]} open value="" emptyLabel="No options available" />,
    );
    expect(
      getComputedStyle(await screen.findByText("No options available")).color,
    ).toBe(debugColor);
    combobox.unmount();

    const groups = [
      {
        id: "files",
        label: "Files",
        items: [{ id: "open", label: "Open file", onSelect: () => {} }],
      },
      {
        id: "folders",
        label: "Folders",
        items: [{ id: "new", label: "New folder", onSelect: () => {} }],
      },
    ];
    const renderCommand = (query: string) => (
      <Command
        items={groups}
        open
        inputValue={query}
        onInputValueChange={() => {}}
        onOpenChange={() => {}}
      />
    );
    const command = render(renderCommand(""));
    const groupLabel = await screen.findByText("Folders");
    const secondGroup = groupLabel.closest(".dn-base-ui-command-group")!;
    expect(getComputedStyle(groupLabel).color).toBe(debugColor);
    // jsdom does not compute styles for pseudo-elements.
    expect(
      Array.from(styles.sheet!.cssRules).some(
        (rule) =>
          rule instanceof CSSStyleRule &&
          rule.selectorText.endsWith("::before") &&
          secondGroup.matches(rule.selectorText.replace(/::before$/, "")) &&
          rule.style.getPropertyValue("background-color") === debugColor,
      ),
    ).toBe(true);
    command.rerender(renderCommand("missing"));
    expect(
      getComputedStyle(await screen.findByText("No results found.")).color,
    ).toBe(debugColor);
    command.unmount();

    render(
      <ContextMenu
        trigger={<button type="button">Open menu</button>}
        items={[
          { id: "rename", label: "Rename" },
          { id: "separator", type: "separator" },
        ]}
      />,
    );
    fireEvent.contextMenu(screen.getByRole("button", { name: "Open menu" }));
    const menu = await screen.findByRole("menu");
    const separator = menu.querySelector(".dn-base-ui-context-menu-separator")!;
    expect(getComputedStyle(separator).backgroundColor).toBe(debugColor);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode highlights tree guides and text entry placeholders", () => {
  const styles = document.createElement("style");
  styles.textContent = [
    "src/core/styles/debug.css",
    "src/react/components/ChatInput/ChatInput.css",
    "src/react/components/Tree/Tree.css",
  ]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    render(
      <>
        <Tree
          aria-label="Files"
          expandedIds={["folder"]}
          items={[
            {
              id: "folder",
              label: "Folder",
              children: [{ id: "file", label: "File" }],
            },
          ]}
          showChildHairline
        />
        <Input placeholder="File name" />
        <Textarea placeholder="File description" />
        <ChatInput placeholder="Message" />
        <ChatInput border={false} placeholder="Reply" />
      </>,
    );

    const guide = screen
      .getByRole("row", { name: "File" })
      .querySelector(".dn-base-ui-tree-rail")!;
    const controls = [
      screen.getByPlaceholderText("File name"),
      screen.getByPlaceholderText("File description"),
      screen.getByPlaceholderText("Message"),
      screen.getByPlaceholderText("Reply"),
    ];
    const debugColor = "var(--dn-color-debug)";
    // jsdom does not compute styles for pseudo-elements.
    const placeholderRules = Array.from(styles.sheet!.cssRules).filter(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule &&
        rule.selectorText.endsWith("::placeholder"),
    );
    const hasRedPlaceholder = (control: HTMLElement) =>
      placeholderRules.some(
        (rule) =>
          control.matches(rule.selectorText.replace(/::placeholder$/, "")) &&
          rule.style.getPropertyValue("color") === debugColor,
      );

    expect(getComputedStyle(guide).backgroundColor).not.toBe(debugColor);
    expect(controls.map(hasRedPlaceholder)).toEqual([
      false,
      false,
      false,
      false,
    ]);

    setDensityDebugMode(true);

    expect(getComputedStyle(guide).backgroundColor).toBe(debugColor);
    expect(controls.map(hasRedPlaceholder)).toEqual([true, true, true, true]);

    setDensityDebugMode(false);

    expect(getComputedStyle(guide).backgroundColor).not.toBe(debugColor);
    expect(controls.map(hasRedPlaceholder)).toEqual([
      false,
      false,
      false,
      false,
    ]);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode overrides stepped foregrounds inside component scopes", () => {
  const styles = document.createElement("style");
  // jsdom applies later custom property declarations before considering !important.
  styles.textContent = [
    "src/core/styles/emphasis.css",
    "src/react/components/Field/Field.css",
    "src/react/components/Select/Select.css",
    "src/core/styles/debug.css",
  ]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    render(
      <Select
        emphasis="secondary"
        hint="Choose a density"
        items={[{ value: "compact", label: "Compact" }]}
        value="compact"
      />,
    );

    const trigger = screen.getByRole("combobox");
    const caret = trigger.querySelector(".dn-base-ui-select-caret")!;
    const field = trigger.closest(".dn-base-ui-field")!;
    const hint = screen.getByText("Choose a density");
    const steppedColor = (element: Element) =>
      getComputedStyle(element).getPropertyValue("--dn-color-text-step-down");

    expect(steppedColor(trigger)).toBe("var(--dn-color-text-tertiary)");
    expect(steppedColor(field)).toBe("var(--dn-color-text-secondary)");
    expect(getComputedStyle(hint).color).toBe("var(--dn-color-text-tertiary)");

    setDensityDebugMode(true);

    for (const element of [trigger, caret, field, hint]) {
      expect(steppedColor(element)).toBe("var(--dn-color-debug)");
    }
    expect(getComputedStyle(hint).color).toBe("var(--dn-color-debug)");

    setDensityDebugMode(false);

    expect(steppedColor(trigger)).toBe("var(--dn-color-text-tertiary)");
    expect(steppedColor(field)).toBe("var(--dn-color-text-secondary)");
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode highlights inherited avatars, heading subtitles, and checkbox boxes", () => {
  const styles = document.createElement("style");
  styles.textContent = [
    "Avatar/Avatar.css",
    "Heading/Heading.css",
    "Checkbox/Checkbox.css",
  ]
    .map((file) => readFileSync(`src/react/components/${file}`, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    render(
      <>
        <Avatar alt="Mira Chen" fallback="MC" />
        <Heading title="Workspace goals" subtitle="Select all that apply" />
        <Checkbox checked readOnly>
          Manage projects
        </Checkbox>
      </>,
    );

    const avatar = screen.getByText("MC").parentElement!;
    const subtitle = screen.getByText("Select all that apply");
    const checkbox = screen.getByRole("checkbox");
    const box = checkbox.querySelector(".dn-base-ui-checkbox-control")!;
    const checkmark = box.querySelector("svg path")!;
    const debugColor = "var(--dn-color-debug)";

    expect(avatar.hasAttribute("data-dn-size")).toBe(false);
    expect(getComputedStyle(avatar).outline).not.toContain(debugColor);
    expect(getComputedStyle(subtitle).color).not.toBe(debugColor);
    expect(getComputedStyle(box).outline).not.toContain(debugColor);
    expect(getComputedStyle(box).color).not.toBe(debugColor);

    setDensityDebugMode(true);

    expect(getComputedStyle(avatar).outline).toContain(debugColor);
    expect(getComputedStyle(avatar).color).toBe(debugColor);
    expect(getComputedStyle(subtitle).color).toBe(debugColor);
    expect(getComputedStyle(box).outline).toContain(debugColor);
    expect(getComputedStyle(box).color).toBe(debugColor);
    expect(checkmark.getAttribute("stroke")).toBe("currentColor");
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode highlights switch labels, tracks, and thumbs", () => {
  const styles = document.createElement("style");
  styles.textContent = [
    "src/core/styles/debug.css",
    "src/react/components/Switch/Switch.css",
  ]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    render(
      <>
        <Switch checked={false} readOnly>
          Notifications
        </Switch>
        <Switch checked disabled appearance="outline" emphasis="primary">
          Disabled notifications
        </Switch>
        <Switch
          checked
          readOnly
          label="Field notifications"
          fieldOrientation="horizontal"
        >
          All channels
        </Switch>
      </>,
    );

    const switches = screen.getAllByRole("switch");
    const labels = [
      "Notifications",
      "Disabled notifications",
      "Field notifications",
      "All channels",
    ].map((label) => screen.getByText(label));
    const debugColor = "var(--dn-color-debug)";
    const controlParts = switches.flatMap((control) =>
      Array.from(
        control.querySelectorAll(
          ".dn-base-ui-switch-track, .dn-base-ui-switch-thumb",
        ),
      ),
    );

    expect(controlParts).toHaveLength(6);
    expect(labels.map((label) => getComputedStyle(label).color)).not.toContain(
      debugColor,
    );
    expect(
      controlParts.some((part) =>
        getComputedStyle(part).outline.includes(debugColor),
      ),
    ).toBe(false);

    setDensityDebugMode(true);

    for (const label of labels) {
      expect(getComputedStyle(label).color).toBe(debugColor);
    }
    for (const part of controlParts) {
      expect(getComputedStyle(part).outline).toContain(debugColor);
    }

    setDensityDebugMode(false);

    expect(labels.map((label) => getComputedStyle(label).color)).not.toContain(
      debugColor,
    );
    expect(
      controlParts.some((part) =>
        getComputedStyle(part).outline.includes(debugColor),
      ),
    ).toBe(false);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode highlights spinner and slider anatomy", () => {
  const styles = document.createElement("style");
  styles.textContent = ["Spinner/Spinner.css", "Slider/Slider.css"]
    .map((file) => readFileSync(`src/react/components/${file}`, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    const { container } = render(
      <>
        <Spinner label="Loading results" />
        <Slider disabled showValue value={40} valueLabel="40 percent" />
      </>,
    );
    const spinnerLabel = screen.getByText("Loading results");
    const spinnerRing = container.querySelector(
      ".dn-base-ui-spinner-indicator",
    )!;
    const sliderValue = screen.getByText("40 percent");
    const track = container.querySelector(".dn-base-ui-slider-track")!;
    const fill = container.querySelector(".dn-base-ui-slider-indicator")!;
    const thumb = container.querySelector(".dn-base-ui-slider-thumb")!;
    const debugColor = "var(--dn-color-debug)";
    const getPaint = () => [
      getComputedStyle(spinnerLabel).color,
      getComputedStyle(spinnerRing).borderTopColor,
      getComputedStyle(sliderValue).color,
      getComputedStyle(track).outline,
      getComputedStyle(fill).backgroundColor,
      getComputedStyle(thumb).outline,
    ];
    const normalPaint = getPaint();

    setDensityDebugMode(true);

    expect(getPaint()).toEqual([
      debugColor,
      debugColor,
      debugColor,
      `1px solid ${debugColor}`,
      debugColor,
      `1px solid ${debugColor}`,
    ]);

    setDensityDebugMode(false);

    expect(getPaint()).toEqual(normalPaint);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode highlights progress anatomy and both resize rail orientations", () => {
  const styles = document.createElement("style");
  styles.textContent = ["Progress/Progress.css", "ResizeRail/ResizeRail.css"]
    .map((file) => readFileSync(`src/react/components/${file}`, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    const { container } = render(
      <>
        <Progress
          emphasis="primary"
          label="Upload progress"
          showValue
          value={40}
        />
        <ResizeRail />
        <ResizeRail orientation="horizontal" />
      </>,
    );
    const progress = screen.getByRole("progressbar", {
      name: "Upload progress",
    });
    const label = screen.getByText("Upload progress");
    const value = progress.querySelector(".dn-base-ui-progress-value")!;
    const track = progress.querySelector(".dn-base-ui-progress-track")!;
    const indicator = progress.querySelector(".dn-base-ui-progress-indicator")!;
    const railTargets = Array.from(
      container.querySelectorAll(".dn-base-ui-resize-rail__target"),
    );
    const debugColor = "var(--dn-color-debug)";
    const getPaint = () => [
      getComputedStyle(label).color,
      getComputedStyle(value).color,
      getComputedStyle(track).outline,
      getComputedStyle(indicator).backgroundColor,
      ...railTargets.map((target) => getComputedStyle(target).backgroundColor),
    ];
    const normalPaint = getPaint();

    setDensityDebugMode(true);

    expect(getPaint()).toEqual([
      debugColor,
      debugColor,
      `1px solid ${debugColor}`,
      debugColor,
      debugColor,
      debugColor,
    ]);

    setDensityDebugMode(false);

    expect(getPaint()).toEqual(normalPaint);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});

test("debug mode colors the compass and map scale without local size or emphasis", () => {
  const styles = document.createElement("style");
  styles.textContent = ["MapCompass/MapCompass.css", "MapScale/MapScale.css"]
    .map((file) => readFileSync(`src/react/components/${file}`, "utf8"))
    .join("\n");
  document.head.append(styles);

  try {
    render(
      <>
        <MapCompass angle={18} />
        <MapScale metersPerPixel={2} />
      </>,
    );
    const compass = screen.getByRole("img", { name: "Compass, 18°" });
    const scale = screen.getByRole("img", { name: "Map scale, 200 m" });
    const debugColor = "var(--dn-color-debug)";
    const north = compass.querySelector(".dn-base-ui-map-compass-north")!;
    const south = compass.querySelector(".dn-base-ui-map-compass-south")!;
    const ticks = compass.querySelector(".dn-base-ui-map-compass-ticks")!;
    const ruler = scale.querySelector("svg")!;

    expect(getComputedStyle(north).fill).not.toBe(debugColor);
    expect(getComputedStyle(scale).color).not.toBe(debugColor);

    setDensityDebugMode(true);

    expect(getComputedStyle(north).fill).toBe(debugColor);
    expect(getComputedStyle(south).fill).toBe(debugColor);
    expect(getComputedStyle(ticks).stroke).toBe(debugColor);
    expect(getComputedStyle(scale).color).toBe(debugColor);
    expect(getComputedStyle(ruler).stroke).toBe("currentColor");

    setDensityDebugMode(false);

    expect(getComputedStyle(north).fill).not.toBe(debugColor);
    expect(getComputedStyle(scale).color).not.toBe(debugColor);
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});
