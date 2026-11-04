import { readFileSync } from "node:fs";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tree } from "../../index";

function ControlledTree(props: {
  onSelect?: () => void;
  onAction?: () => void;
  disabled?: boolean;
  hideChevron?: boolean;
}) {
  const [selectedId, setSelectedId] = React.useState<string>();
  const [expandedIds, setExpandedIds] = React.useState<string[]>([]);

  return (
    <Tree
      aria-label="Files"
      selectedId={selectedId}
      expandedIds={expandedIds}
      onSelectedIdChange={setSelectedId}
      onExpandedIdsChange={setExpandedIds}
      items={[
        {
          id: "src",
          label: "src",
          chevronPosition: props.hideChevron ? "none" : undefined,
          disabled: props.disabled,
          childrenEnd: props.onAction ? (
            <button onClick={props.onAction}>More</button>
          ) : undefined,
          children: [
            { id: "index", label: "index.ts", onSelect: props.onSelect },
          ],
        },
      ]}
    />
  );
}

describe("Tree", () => {
  it("uses step-down color for standalone slot icons", () => {
    const styles = readFileSync("./src/react/components/Tree/Tree.css", "utf8");
    expect(styles).toMatch(
      /\.dn-base-ui-tree-start > svg,\s*\.dn-base-ui-tree-end > svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it("aligns its content to the start of its grid container", () => {
    const treeStyles = readFileSync(
      "./src/react/components/Tree/Tree.css",
      "utf8",
    );

    render(
      <Tree
        aria-label="Top-aligned files"
        items={[{ id: "readme", label: "README.md" }]}
      />,
    );

    expect(screen.getByRole("treegrid").className).toContain("dn-base-ui-tree");
    expect(treeStyles).toMatch(
      /\.dn-base-ui-tree,\s*\.dn-base-ui-tree-group\s*\{[^}]*align-content:\s*start;/s,
    );
  });

  it("uses shared clickable hover and selected overlay states", () => {
    const treeStyles = readFileSync(
      "./src/react/components/Tree/Tree.css",
      "utf8",
    );

    expect(treeStyles).not.toMatch(/\.dn-base-ui-tree-row:hover/);
    expect(treeStyles).toMatch(
      /\.dn-base-ui-tree-item\[data-selected\] \.dn-base-ui-tree-row\s*\{\s*background:\s*var\(--dn-color-surface-selected-translucent\);\s*\}/s,
    );
  });

  it("controls selection and expansion independently through branch rows", async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<ControlledTree onSelect={onSelect} />);

    const tree = screen.getByRole("treegrid", { name: "Files" });
    const branch = screen.getByRole("row", { name: /src/i });
    expect(tree).toBeTruthy();
    expect(branch.getAttribute("aria-expanded")).toBe("false");
    expect(
      branch
        .querySelector(".dn-base-ui-tree-row")
        ?.getAttribute("data-dn-clickable"),
    ).toBe("");
    expect(screen.queryByRole("listitem")).toBeNull();

    await user.click(screen.getByText("src"));

    expect(branch.getAttribute("aria-expanded")).toBe("true");
    expect(branch.getAttribute("data-selected")).toBe("true");
    const leaf = screen.getByRole("row", { name: /index\.ts/i });
    await user.click(leaf);

    expect(leaf.getAttribute("data-selected")).toBe("true");
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("lets chevrons toggle without selecting and keeps embedded actions isolated", async () => {
    const onAction = vi.fn();
    const user = userEvent.setup();
    render(<ControlledTree onAction={onAction} />);

    const branch = screen.getByRole("row", { name: /src/i });
    const chevron = screen.getByRole("button", { name: /expand src/i });
    expect(chevron.previousElementSibling).toBeNull();
    expect(chevron.querySelector(".dn-base-ui-tree-chevron-icon")).toBeTruthy();
    await user.click(chevron);
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    expect(branch.hasAttribute("data-selected")).toBe(false);

    await user.click(screen.getByRole("button", { name: "More" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    expect(branch.hasAttribute("data-selected")).toBe(false);
  });

  it("steps down chevron color and retains disabled row opacity", () => {
    const styles = readFileSync("./src/react/components/Tree/Tree.css", "utf8");
    expect(styles).toMatch(
      /\.dn-base-ui-tree-chevron-icon\s*\{[^}]*color:\s*var\(--dn-color-text-step-down\);/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-tree-item\[data-disabled\]\s+\.dn-base-ui-tree-row\s*\{[^}]*opacity:\s*0\.5;/s,
    );
  });

  it("places branch chevrons at either edge or hides their icon", async () => {
    const onExpandedIdsChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Tree
        aria-label="Files without chevrons"
        expandedIds={[]}
        items={[
          {
            id: "src",
            label: "src",
            chevronPosition: "none",
            children: [{ id: "index", label: "index.ts" }],
          },
        ]}
        onExpandedIdsChange={onExpandedIdsChange}
      />,
    );

    const branch = screen.getByRole("row", { name: /src/i });
    expect(screen.getByRole("button", { name: /expand/i })).toBeTruthy();
    expect(branch.querySelector(".dn-base-ui-tree-chevron-icon")).toBeNull();

    await user.click(branch.querySelector(".dn-base-ui-tree-row")!);
    expect(onExpandedIdsChange).toHaveBeenCalledWith(["src"]);

    render(
      <Tree
        aria-label="Files with end chevrons"
        expandedIds={[]}
        items={[
          {
            id: "src-end",
            label: "src",
            childrenEnd: <span>More</span>,
            chevronPosition: "end",
            children: [{ id: "index-end", label: "index.ts" }],
          },
        ]}
        onExpandedIdsChange={onExpandedIdsChange}
      />,
    );

    const endBranch = screen.getAllByRole("row", { name: "src" })[1];
    const endChevron = endBranch.querySelector(".dn-base-ui-tree-chevron--end");
    expect(
      endBranch.querySelector(".dn-base-ui-tree-chevron-spacer"),
    ).toBeTruthy();
    expect(endChevron?.previousElementSibling?.textContent).toBe("More");
    await user.click(endChevron!);
    expect(onExpandedIdsChange).toHaveBeenLastCalledWith(["src-end"]);
  });

  it("omits the leading spacer only on leaves with a hidden chevron", () => {
    render(
      <Tree
        aria-label="Files with mixed chevron positions"
        items={[
          { id: "hidden", label: "Hidden slot", chevronPosition: "none" },
          { id: "default", label: "Default slot" },
        ]}
      />,
    );

    const hidden = screen.getByRole("row", { name: "Hidden slot" });
    const defaultRow = screen.getByRole("row", { name: "Default slot" });
    expect(hidden.querySelector(".dn-base-ui-tree-chevron-spacer")).toBeNull();
    expect(
      defaultRow.querySelector(".dn-base-ui-tree-chevron-spacer"),
    ).toBeTruthy();
  });

  it("keeps hidden branch expansion accessible without reserving space", async () => {
    const styles = readFileSync("./src/react/components/Tree/Tree.css", "utf8");
    const user = userEvent.setup();
    render(<ControlledTree hideChevron />);

    const branch = screen.getByRole("row", { name: "src" });
    const expand = within(branch).getByRole("button", { name: /expand src/i });
    expect(expand.querySelector("svg")).toBeNull();
    expect(styles).toMatch(
      /\.dn-base-ui-tree-chevron--hidden\s*\{[^}]*position:\s*absolute;/s,
    );

    fireEvent.click(expand);
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    expect(
      within(branch).getByRole("button", { name: /collapse src/i }),
    ).toBeTruthy();

    await user.click(screen.getByText("src"));
    expect(branch.getAttribute("aria-expanded")).toBe("false");
    await user.click(screen.getByText("src"));
    expect(branch.getAttribute("aria-expanded")).toBe("true");

    branch.focus();
    fireEvent.keyDown(branch, { key: "ArrowLeft" });
    expect(branch.getAttribute("aria-expanded")).toBe("false");
    fireEvent.keyDown(branch, { key: "ArrowRight" });
    expect(branch.getAttribute("aria-expanded")).toBe("true");
  });

  it("uses tree keyboard navigation and does not activate disabled branches", async () => {
    const user = userEvent.setup();
    render(<ControlledTree />);

    const branch = screen.getByRole("row", { name: /src/i });
    branch.focus();
    fireEvent.keyDown(branch, { key: "ArrowRight" });
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(branch, { key: "ArrowLeft" });
    expect(branch.getAttribute("aria-expanded")).toBe("false");

    render(<ControlledTree disabled />);
    const disabledBranch = screen.getAllByRole("row", { name: /src/i })[1];
    await user.click(disabledBranch.querySelector(".dn-base-ui-tree-row")!);
    expect(disabledBranch.getAttribute("aria-expanded")).toBe("false");
    expect(disabledBranch.hasAttribute("data-selected")).toBe(false);
  });

  it("keeps row style overrides on Tree-owned row anatomy", () => {
    render(
      <Tree
        aria-label="Styled files"
        rowStyle={{ paddingBlock: "0.25rem" }}
        items={[{ id: "readme", label: "README.md" }]}
      />,
    );

    const row = screen.getByRole("row", { name: /readme/i });
    expect(
      row
        .querySelector(".dn-base-ui-tree-row")
        ?.getAttribute("data-dn-clickable"),
    ).toBe("");
    expect(
      row
        .querySelector(".dn-base-ui-tree-row")
        ?.getAttribute("data-dn-emphasis"),
    ).toBe("ghost-primary");
    expect(
      row.querySelector(".dn-base-ui-tree-row")?.getAttribute("style"),
    ).toContain("padding-block: 0.25rem");
  });

  it("indents nested groups and optionally shows their hairline", () => {
    const { rerender } = render(
      <Tree
        aria-label="Nested files"
        expandedIds={["src", "components"]}
        items={[
          {
            id: "src",
            label: "src",
            children: [
              {
                id: "components",
                label: "components",
                children: [{ id: "index", label: "index.ts" }],
              },
            ],
          },
        ]}
      />,
    );

    expect(
      screen
        .getByRole("row", { name: /index\.ts/i })
        .querySelector(".dn-base-ui-tree-row")?.className,
    ).toBe("dn-base-ui-tree-row");
    expect(
      screen
        .queryByText("index.ts")
        ?.closest(".dn-base-ui-tree-row")
        ?.querySelector(".dn-base-ui-tree-rails"),
    ).toBeNull();

    rerender(
      <Tree
        aria-label="Nested files"
        expandedIds={["src", "components"]}
        showChildHairline
        items={[
          {
            id: "src",
            label: "src",
            children: [
              {
                id: "components",
                label: "components",
                children: [{ id: "index", label: "index.ts" }],
              },
            ],
          },
        ]}
      />,
    );

    const tree = screen.getByRole("treegrid", { name: "Nested files" });
    const nestedBranch = screen.getByRole("row", { name: /components/i });
    const nestedLeaf = screen.getByRole("row", { name: /index\.ts/i });

    expect(tree.className).toContain("dn-base-ui-tree--show-child-hairline");
    expect(
      nestedBranch.closest(".dn-base-ui-tree-item")?.getAttribute("data-level"),
    ).toBe("2");
    expect(
      nestedLeaf.closest(".dn-base-ui-tree-item")?.getAttribute("data-level"),
    ).toBe("3");
    expect(nestedBranch.querySelectorAll(".dn-base-ui-tree-rail")).toHaveLength(
      1,
    );
    expect(nestedLeaf.querySelectorAll(".dn-base-ui-tree-rail")).toHaveLength(
      2,
    );
  });

  it("renders start and end content without activating the row", async () => {
    const onStart = vi.fn();
    const onEnd = vi.fn();
    const user = userEvent.setup();
    render(
      <Tree
        aria-label="Slotted files"
        items={[
          {
            id: "readme",
            label: "README.md",
            childrenStart: <button onClick={onStart}>Icon</button>,
            childrenEnd: <button onClick={onEnd}>More</button>,
          },
        ]}
      />,
    );

    const row = screen.getByRole("row", { name: /readme/i });
    await user.click(screen.getByRole("button", { name: "Icon" }));
    await user.click(screen.getByRole("button", { name: "More" }));
    expect(onStart).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(row.hasAttribute("data-selected")).toBe(false);
  });
});
