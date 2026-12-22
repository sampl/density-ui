import { readFileSync } from "node:fs";
import postcss from "postcss";
import { expect, it } from "vitest";
import { densityThemes } from "../../../src/theme/index.mjs";

const token = "--dn-color-modal-backdrop";
const fallback = "color-mix(in srgb, var(--dn-color-text) 22%, transparent)";

it.each(densityThemes)("defines the backdrop for each $id palette", (theme) => {
  const stylesheet = new URL(
    `../../../src/theme/themes/${theme.id}.css`,
    import.meta.url,
  );
  const values = [];
  postcss.parse(readFileSync(stylesheet, "utf8")).walkDecls(token, (decl) => {
    values.push(
      decl.value.replace(/\s+/g, " ").replace(/\( /g, "(").replace(/ \)/g, ")"),
    );
  });
  expect(values).toEqual([
    ["density-modern-dark", "density-onyx-dark"].includes(theme.id)
      ? "rgb(0 0 0 / 55%)"
      : theme.id === "density-studio-light"
        ? "rgb(0 0 0 / 40%)"
        : ["density-studio-dark", "density-sculpted-dark"].includes(theme.id)
          ? "rgb(0 0 0 / 64%)"
          : fallback,
  ]);
});

it.each(["AlertDialog", "Command", "Dialog", "Drawer"])(
  "%s uses the theme backdrop with the existing mix as a fallback",
  (component) => {
    const stylesheet = new URL(
      `../../../src/react/components/${component}/${component}.css`,
      import.meta.url,
    );
    const css = postcss.parse(readFileSync(stylesheet, "utf8"));
    const backdrop = css.nodes.find(
      (rule) => rule.type === "rule" && rule.selector.endsWith("-backdrop"),
    );
    const background = backdrop.nodes.find(
      (decl) => decl.prop === "background",
    );
    expect(background.value.replace(/\s/g, "")).toBe(
      `var(${token}, ${fallback})`.replace(/\s/g, ""),
    );
  },
);
