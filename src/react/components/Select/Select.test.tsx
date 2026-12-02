import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import { useState } from "react";
import userEvent from "@testing-library/user-event";
import { Select } from "../../index";
import { densityItems as fixtureDensityItems } from "../../test/componentFixtures";

const densityItems = fixtureDensityItems.map(({ label, ...item }) => ({
  ...item,
  title: label,
}));

describe("Select", () => {
  it("names a standalone trigger independently of its value and restores focus on Escape", async () => {
    const user = userEvent.setup();
    render(<Select aria-label="Model" items={densityItems} value="compact" />);

    const trigger = screen.getByRole("combobox", { name: "Model" });
    expect(within(trigger).getByText("Compact")).toBeTruthy();

    await user.click(trigger);
    const listbox = await screen.findByRole("listbox");
    expect(
      within(listbox).getByRole("option", { name: "Compact", selected: true }),
    ).toBeTruthy();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).toBeNull();
      expect(document.activeElement).toBe(trigger);
    });
  });

  it("renders optional leading content in the trigger before the value", async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Density"
        childrenStart={<span aria-hidden="true">Workspace mark</span>}
        items={densityItems}
        value="compact"
      />,
    );

    const trigger = screen.getByRole("combobox", { name: "Density" });
    const mark = within(trigger).getByText("Workspace mark");
    const value = within(trigger).getByText("Compact");
    expect(
      mark.compareDocumentPosition(value) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(trigger.querySelector(".dn-base-ui-select-caret")).toBeTruthy();

    await user.click(trigger);
    const listbox = await screen.findByRole("listbox");
    expect(within(listbox).queryByText("Workspace mark")).toBeNull();
  });

  it("shows each option's leading content in the popup and when selected", async () => {
    const user = userEvent.setup();
    render(
      <Select
        aria-label="Layout"
        placeholder="Choose a layout"
        items={[
          {
            label: "Workspace",
            items: [
              { value: "compact", title: "Compact", childrenStart: "C" },
              { value: "wide", title: "Wide", childrenStart: "W" },
              { value: "plain", title: "Plain" },
            ],
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("combobox", { name: "Layout" });
    expect(within(trigger).getByText("Choose a layout")).toBeTruthy();
    expect(within(trigger).queryByText("C")).toBeNull();

    await user.click(trigger);
    const compact = await screen.findByRole("option", { name: "Compact" });
    const wide = screen.getByRole("option", { name: "Wide" });
    expect(within(compact).getByText("C").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(within(wide).getByText("W").getAttribute("aria-hidden")).toBe(
      "true",
    );
    await user.click(compact);

    const selectedIcon = within(trigger).getByText("C");
    const selectedLabel = within(trigger).getByText("Compact");
    expect(selectedIcon.getAttribute("aria-hidden")).toBe("true");
    expect(
      selectedIcon.compareDocumentPosition(selectedLabel) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    await user.click(trigger);
    await user.click(await screen.findByRole("option", { name: "Plain" }));
    expect(within(trigger).getByText("Plain")).toBeTruthy();
    expect(within(trigger).queryByText("C")).toBeNull();
  });

  it("keeps leading content with custom selected labels and preserves form values", () => {
    render(
      <form aria-label="Preferences">
        <Select
          aria-label="Layout"
          multiple
          name="layout"
          value={["compact", "wide"]}
          itemToStringLabel={(value) => `Layout: ${value}`}
          items={[
            { value: "compact", title: "Compact", childrenStart: "C" },
            { value: "wide", title: "Wide", childrenStart: "W" },
          ]}
        />
      </form>,
    );

    const trigger = screen.getByRole("combobox", { name: "Layout" });
    expect(within(trigger).getByText("Layout: compact")).toBeTruthy();
    expect(within(trigger).getByText("Layout: wide")).toBeTruthy();
    expect(within(trigger).getByText("C").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(within(trigger).getByText("W").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(
      new FormData(
        screen.getByRole("form", { name: "Preferences" }) as HTMLFormElement,
      ).getAll("layout"),
    ).toEqual(["compact", "wide"]);
  });

  it("hides the complete indicator slot without changing selection behavior", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Select items={densityItems} value="compact" />,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger.querySelector(".dn-base-ui-select-caret")).toBeTruthy();
    rerender(
      <Select
        items={densityItems}
        value="compact"
        showChevron={false}
        onValueChange={onValueChange}
      />,
    );
    expect(trigger.querySelector(".dn-base-ui-select-icon")).toBeNull();
    expect(trigger.querySelector(".dn-base-ui-list-item-end")).toBeNull();
    await user.click(trigger);
    await user.click(
      await screen.findByRole("option", { name: "Comfortable" }),
    );
    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.objectContaining({ reason: "item-press" }),
    );
  });

  it("lets showChevron hide custom indicators and restore them", () => {
    const { rerender } = render(
      <Select
        items={densityItems}
        value="compact"
        icon={<span>Custom</span>}
        showChevron={false}
      />,
    );
    expect(screen.queryByText("Custom")).toBeNull();
    rerender(
      <Select
        items={densityItems}
        value="compact"
        icon={<span>Custom</span>}
        showChevron
      />,
    );
    expect(screen.getByText("Custom")).toBeTruthy();
  });

  const groupedItems = [
    {
      label: <strong>Public</strong>,
      items: [{ value: "compact", title: "Compact" }],
    },
    {
      label: "Secret",
      items: [
        { value: "disabled", title: "Disabled", disabled: true },
        { value: "comfortable", title: "Comfortable" },
      ],
    },
  ];

  it("scales group-label insets with the same theme padding lengths as options", () => {
    const styles = readFileSync(
      "src/react/components/Select/Select.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-select-group-label\s*\{\s*padding:\s*var\(--dn-padding-3\) var\(--dn-padding-5\);/,
    );
  });

  it("renders accessible option groups while preserving the selected label", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select
        items={groupedItems}
        value="compact"
        onValueChange={onValueChange}
      />,
    );

    expect(screen.getByRole("combobox").textContent).toContain("Compact");
    await user.click(screen.getByRole("combobox"));

    const publicGroup = await screen.findByRole("group", { name: "Public" });
    const secretGroup = screen.getByRole("group", { name: "Secret" });
    expect(
      within(publicGroup).getByRole("option", { name: "Compact" }),
    ).toBeTruthy();
    expect(within(secretGroup).getAllByRole("option")).toHaveLength(2);
    const disabled = within(secretGroup).getByRole("option", {
      name: "Disabled",
    });
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
    await user.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();
    await user.click(
      within(secretGroup).getByRole("option", { name: "Comfortable" }),
    );
    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.objectContaining({ reason: "item-press" }),
    );
  });

  it("supports keyboard selection across groups and submits the selected value", async () => {
    const user = userEvent.setup();
    function GroupedForm() {
      const [value, setValue] = useState<string | null>("compact");
      return (
        <form aria-label="Preferences">
          <Select
            items={groupedItems}
            name="density"
            value={value}
            onValueChange={(nextValue) => {
              if (typeof nextValue === "string" || nextValue === null) {
                setValue(nextValue);
              }
            }}
          />
        </form>
      );
    }
    render(<GroupedForm />);
    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{End}{Enter}");

    expect(screen.getByRole("combobox").textContent).toContain("Comfortable");
    expect(
      new FormData(
        screen.getByRole("form", { name: "Preferences" }) as HTMLFormElement,
      ).get("density"),
    ).toBe("comfortable");
  });

  it("renders Select value and calls onValueChange for enabled options", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Select
        items={densityItems}
        value="compact"
        onValueChange={onValueChange}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.textContent).toContain("Compact");
    expect(trigger.hasAttribute("data-dn-clickable")).toBe(true);
    expect(trigger.querySelector("svg")).toBeTruthy();

    await user.click(trigger);
    const comfortableOption = await screen.findByRole("option", {
      name: "Comfortable",
    });
    expect(comfortableOption.hasAttribute("data-dn-clickable")).toBe(true);
    expect(
      (
        await screen.findByRole("option", {
          name: "Compact",
        })
      ).getAttribute("data-dn-active"),
    ).toBe("");
    expect(screen.getByRole("option", { name: "Compact" }).textContent).toBe(
      "Compact",
    );

    await user.click(comfortableOption);

    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.objectContaining({ reason: "item-press" }),
    );

    await user.click(trigger);
    const disabledOption = await screen.findByRole("option", {
      name: "Disabled",
    });
    expect(disabledOption.getAttribute("aria-disabled")).toBe("true");

    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("opens above or below the trigger and aligns to its start when clicked", async () => {
    const user = userEvent.setup();
    render(<Select items={densityItems} value="compact" />);

    await user.click(screen.getByRole("combobox"));

    const listbox = await screen.findByRole("listbox");
    const positioner = listbox.closest(".dn-base-ui-select-positioner");
    expect(positioner?.getAttribute("data-side")).toMatch(/^(top|bottom)$/);
    expect(positioner?.getAttribute("data-align")).toBe("start");
  });

  it("caps the popup height to the available space on its chosen side", () => {
    expect(
      readFileSync("./src/react/components/Select/Select.css", "utf8"),
    ).toMatch(
      /\.dn-base-ui-select-popup\s*\{[^}]*max-height:[^;]*var\(--available-height\)/,
    );
  });

  it("keeps primary selected value inside the control", () => {
    render(<Select emphasis="primary" items={densityItems} value="compact" />);

    const title = screen
      .getByRole("combobox")
      .querySelector(".dn-base-ui-list-item-title");

    expect(title?.className).toContain("dn-base-ui-list-item-title");
  });

  it("allows the default Select caret icon to be overridden", () => {
    render(
      <Select
        items={densityItems}
        value="compact"
        onValueChange={() => {}}
        icon={<span>Custom</span>}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.querySelector("svg")).toBeNull();
    expect(screen.getByText("Custom").textContent).toBe("Custom");
    expect(
      readFileSync("./src/react/components/Select/Select.css", "utf8"),
    ).toMatch(/\.dn-base-ui-select-icon\s*\{[^}]*color:\s*currentColor;/s);
  });

  it("forwards appearance and emphasis to the intrinsically sized trigger", () => {
    render(
      <Select
        appearance="outline"
        emphasis="primary"
        items={densityItems}
        value="compact"
        onValueChange={() => {}}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.className).toContain("dn-base-ui-select-trigger");
    expect(trigger.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(trigger.dataset.dnAppearance).toBe("outline");
  });

  it("gives each dropdown item its full row content column", async () => {
    const user = userEvent.setup();

    render(<Select items={densityItems} value="compact" />);

    await user.click(screen.getByRole("combobox"));

    const option = await screen.findByRole("option", { name: "Comfortable" });
    expect(option.querySelector(".dn-base-ui-list-item-content")).toBeTruthy();
    expect(
      readFileSync("./src/react/components/Select/Select.css", "utf8"),
    ).not.toMatch(/\.dn-base-ui-select-item\s*\{[^}]*grid-template-columns/);
  });

  it("keeps intrinsic popup spacing", async () => {
    const user = userEvent.setup();

    render(<Select items={densityItems} value="compact" />);

    await user.click(screen.getByRole("combobox"));
    const popup = (
      await screen.findByRole("option", { name: "Comfortable" })
    ).closest(".dn-base-ui-select-popup");

    expect(popup).not.toBeNull();
    expect(popup?.hasAttribute("data-dn-padding")).toBe(false);
    expect(
      readFileSync("./src/react/components/Select/Select.css", "utf8"),
    ).toMatch(
      /\.dn-base-ui-select-popup\s*\{[^}]*padding:\s*var\(--dn-padding-2\)/,
    );
  });

  it("applies the resolved size to the portalled popup", async () => {
    const user = userEvent.setup();

    render(<Select items={densityItems} size="lg" value="compact" />);

    const trigger = screen.getByRole("combobox");
    expect(trigger.getAttribute("data-dn-padding")).toBe("md");

    await user.click(trigger);
    const popup = (
      await screen.findByRole("option", { name: "Comfortable" })
    ).closest(".dn-base-ui-select-popup");
    expect(popup?.hasAttribute("data-dn-padding")).toBe(false);
    expect(popup?.getAttribute("data-dn-size")).toBe("lg");
  });
});
