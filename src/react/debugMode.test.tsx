import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Avatar } from "./components/Avatar/Avatar";
import { Checkbox } from "./components/Checkbox/Checkbox";
import { Heading } from "./components/Heading/Heading";
import { setDensityDebugMode } from "./debugMode";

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
