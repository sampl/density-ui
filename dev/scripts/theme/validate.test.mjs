// cspell:ignore oklch
import { describe, expect, it } from "vitest";
import { densityThemeVariables } from "../../../src/theme/index.mjs";
import { validateTheme } from "../../../src/theme/validate.mjs";
import { contrastRatio } from "../../../src/theme/contrast.mjs";

const values = () =>
  Object.fromEntries(
    densityThemeVariables
      .filter(
        ({ valueType }) =>
          valueType !== "background-image" && valueType !== "shadow-list",
      )
      .map(({ name, valueType }) => [
        name,
        name.startsWith("--dn-color-depth-stripe-")
          ? "initial"
          : name === "--dn-color-modal-backdrop"
            ? "rgb(0 0 0 / 22%)"
            : valueType === "color"
              ? name.endsWith("background") ||
                name.includes("depth-") ||
                name === "--dn-color-item"
                ? "white"
                : "black"
              : valueType === "number"
                ? "1"
                : valueType === "length"
                  ? "1rem"
                  : valueType === "shadow"
                    ? "none"
                    : "sans-serif",
      ]),
  );
const declarations = (tokens) =>
  Object.entries(tokens)
    .map(([name, value]) => `${name}: ${value};`)
    .join("\n");
const theme = (
  tokens = values(),
  selector = ':where([data-dn-theme="test"])',
) => `${selector} {\n${declarations(tokens)}\n}`;

describe("theme validation", () => {
  it.each(["light", "dark"])(
    "accepts a single native %s color scheme",
    (mode) => {
      const css = theme().replace("{", `{ color-scheme: ${mode};`);
      expect(validateTheme(css).findings).toEqual([]);
    },
  );

  it.each(["auto", "light dark", "var(--scheme)", "dark !important"])(
    "rejects unsupported native color-scheme value %s",
    (value) => {
      const css = theme().replace("{", `{ color-scheme: ${value};`);
      expect(validateTheme(css).valid).toBe(false);
    },
  );

  it("accepts a complete light-only theme and reports its palette identity", () => {
    const report = validateTheme(theme());
    expect(report.findings).toEqual([]);
    expect(report.valid).toBe(true);
    expect(report.themes).toEqual([{ id: "test" }]);
  });

  it("checks contrast against the nearest authored depth toward zero", () => {
    const tokens = values();
    for (const depth of [-3, -2, -1, 2, 3])
      delete tokens[`--dn-color-depth-${depth}`];
    tokens["--dn-color-depth-1"] = "black";

    const { findings } = validateTheme(theme(tokens));
    expect(findings).toContainEqual(
      expect.objectContaining({
        code: "missing-override",
        variables: ["--dn-color-depth--3", "--dn-color-depth--2"],
      }),
    );
    const failingDepths = findings
      .filter(
        ({ code, variables }) =>
          code === "contrast-failure" && variables[0] === "--dn-color-text",
      )
      .map(({ variables }) => variables[1]);
    expect(failingDepths).toEqual([
      "--dn-color-depth-1",
      "--dn-color-depth-2",
      "--dn-color-depth-3",
    ]);
  });

  it("requires a valid, readable item background", () => {
    const tokens = values();
    const name = "--dn-color-item";
    delete tokens[name];
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({ code: "missing-variable", variables: [name] }),
    );
    tokens[name] = "1px";
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({ code: "invalid-value", variables: [name] }),
    );
    tokens[name] = "black";
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({
        code: "contrast-failure",
        variables: ["--dn-color-text", name],
      }),
    );
  });

  it.each(["red", "yellow", "green", "blue", "purple"])(
    "requires a valid %s hue in every appearance",
    (hue) => {
      const tokens = values();
      const name = `--dn-color-${hue}`;
      delete tokens[name];
      expect(validateTheme(theme(tokens)).findings).toContainEqual(
        expect.objectContaining({
          code: "missing-variable",
          variables: [name],
        }),
      );

      tokens[name] = "1px";
      expect(validateTheme(theme(tokens)).findings).toContainEqual(
        expect.objectContaining({
          code: "invalid-value",
          variables: [name],
        }),
      );
    },
  );

  it.each([
    "--dn-color-blue-background",
    "--dn-color-red-foreground",
    "--dn-color-purple-border",
    "--dn-color-clickable-yellow-outline-selected-active-foreground",
    "--dn-color-chart-series-5",
  ])("rejects authoring derived palette color %s", (name) => {
    const result = validateTheme(`${theme()}\n${theme({ [name]: "black" })}`);
    expect(result.findings).toEqual([
      expect.objectContaining({
        code: "derived-variable",
        variables: [name],
      }),
    ]);
  });

  it("requires a translucent backdrop and resolves a text-linked backdrop", () => {
    const tokens = values();
    const name = "--dn-color-modal-backdrop";
    delete tokens[name];
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({
        code: "missing-variable",
        variables: [name],
      }),
    );

    tokens[name] = "black";
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({
        code: "invalid-value",
        variables: [name],
      }),
    );

    tokens[name] = "color-mix(in srgb, var(--dn-color-text) 22%, transparent)";
    expect(validateTheme(theme(tokens)).findings).toEqual([]);
  });

  it("validates an explicitly authored semantic color override", () => {
    const name = "--dn-color-destructive";
    const tokens = { ...values(), [name]: "var(--dn-color-blue)" };
    expect(validateTheme(theme(tokens)).findings).toEqual([]);
    tokens[name] = "1px";
    expect(validateTheme(theme(tokens)).findings).toEqual([
      expect.objectContaining({
        code: "invalid-value",
        severity: "error",
        variables: [name],
      }),
    ]);
  });

  it("warns about omitted overrides separately for each palette", () => {
    const light = values();
    const dark = values();
    delete light["--dn-color-destructive"];
    delete dark["--dn-color-depth-stripe-0"];
    const css = `${theme(light)}\n${theme(dark, ':where([data-dn-theme="test-dark"])')}`;
    const report = validateTheme(css);

    expect(report.valid).toBe(true);
    expect(report.findings).toEqual([
      expect.objectContaining({
        code: "missing-override",
        severity: "warning",
        theme: "test",
        variables: ["--dn-color-destructive", "--dn-color-red"],
      }),
      expect.objectContaining({
        code: "missing-override",
        severity: "warning",
        theme: "test-dark",
        variables: ["--dn-color-depth-stripe-0", "--dn-color-depth--1"],
      }),
    ]);
    expect(validateTheme(css, { theme: "test-dark" }).findings).toEqual([
      report.findings[1],
    ]);
  });

  it("reports the required color error when the fallback cannot resolve", () => {
    const tokens = values();
    delete tokens["--dn-color-destructive"];
    delete tokens["--dn-color-red"];
    const report = validateTheme(theme(tokens));

    expect(report.valid).toBe(false);
    expect(report.findings).toEqual([
      expect.objectContaining({
        code: "missing-variable",
        severity: "error",
        variables: ["--dn-color-red"],
      }),
    ]);
  });

  it("resolves references to an omitted semantic color and honors explicit overrides", () => {
    const tokens = values();
    tokens["--dn-color-text"] = "var(--dn-color-destructive)";
    delete tokens["--dn-color-destructive"];

    const report = validateTheme(theme(tokens));
    expect(report.valid).toBe(true);
    expect(report.findings).toEqual([
      expect.objectContaining({
        code: "missing-override",
        variables: ["--dn-color-destructive", "--dn-color-red"],
      }),
    ]);

    tokens["--dn-color-destructive"] = "white";
    const overridden = validateTheme(theme(tokens));
    expect(overridden.findings).toContainEqual(
      expect.objectContaining({
        code: "contrast-failure",
        variables: ["--dn-color-text", "--dn-color-depth-0"],
      }),
    );
    expect(overridden.findings.map(({ code }) => code)).not.toContain(
      "missing-override",
    );
  });

  it.each([
    ...["primary", "secondary", "outline", "ghost"].flatMap((emphasis) =>
      ["normal", "focus", "disabled"].map((state) => [
        `--dn-color-typable-${emphasis}-${state}-foreground`,
        "--dn-color-text",
      ]),
    ),
    ...["primary", "secondary"].flatMap((emphasis) =>
      [
        "normal",
        "hover",
        "active",
        "focus",
        "disabled",
        "selected",
        "selected-active",
      ].map((state) => [
        `--dn-color-clickable-${emphasis}-${state}-border`,
        `--dn-color-clickable-${emphasis}-${state}-background`,
      ]),
    ),
  ])("resolves omitted %s and honors explicit overrides", (name, fallback) => {
    const tokens = values();
    delete tokens[name];
    expect(validateTheme(theme(tokens)).findings).toEqual([
      expect.objectContaining({
        code: "missing-override",
        severity: "warning",
        variables: [name, fallback],
      }),
    ]);

    // A reference from a checked foreground verifies that defaults resolve through the validator.
    const checked = "--dn-color-text-secondary";
    tokens[checked] = `var(${name})`;
    tokens[fallback] = "black";
    if (
      name.startsWith("--dn-color-clickable-primary-") &&
      !name.includes("-disabled-")
    )
      tokens[name.replace(/border$/, "foreground")] = "white";
    expect(validateTheme(theme(tokens)).valid).toBe(true);
    tokens[name] = "white";
    const overridden = validateTheme(theme(tokens));
    expect(overridden.findings).toContainEqual(
      expect.objectContaining({
        code: "contrast-failure",
        variables: [checked, "--dn-color-depth-0"],
      }),
    );
    expect(overridden.findings.map(({ code }) => code)).not.toContain(
      "missing-override",
    );
  });

  it("detects a cycle through an omitted semantic color fallback", () => {
    const tokens = values();
    delete tokens["--dn-color-destructive"];
    tokens["--dn-color-red"] = "var(--dn-color-destructive, black)";
    const report = validateTheme(theme(tokens));

    expect(report.valid).toBe(false);
    expect(report.findings).toEqual([
      expect.objectContaining({
        code: "unresolved-variable",
        message: expect.stringContaining("Cyclic reference"),
        variables: ["--dn-color-red"],
      }),
    ]);
  });

  it("checks primary clickable contrast against the fallback in each palette", () => {
    const foreground = "--dn-color-clickable-primary-normal-foreground";
    const background = "--dn-color-clickable-primary-normal-background";
    const source = "--dn-color-text-inverted";
    const light = values();
    const dark = values();
    delete light[foreground];
    delete dark[foreground];
    dark[source] = "white";
    const darkSelector = ':where([data-dn-theme="test-dark"])';
    const report = validateTheme(
      `${theme(light)}\n${theme(dark, darkSelector)}`,
    );

    expect(report.findings).toEqual([
      expect.objectContaining({
        code: "missing-override",
        theme: "test",
        variables: [foreground, source],
      }),
      expect.objectContaining({
        code: "missing-override",
        theme: "test-dark",
        variables: [foreground, source],
      }),
      expect.objectContaining({
        code: "contrast-failure",
        theme: "test-dark",
        variables: [foreground, background],
      }),
    ]);

    dark[foreground] = "black";
    expect(validateTheme(theme(dark, darkSelector)).findings).toEqual([]);
  });

  it.each([
    ["negative", "destructive", "red"],
    ["positive", "success", "green"],
  ])(
    "resolves omitted chart %s through its semantic color",
    (role, semantic, hue) => {
      const tokens = values();
      const chart = `--dn-color-chart-${role}`;
      const source = `--dn-color-${semantic}`;
      const palette = `--dn-color-${hue}`;
      const text = "--dn-color-text";
      tokens[text] = `var(${chart})`;
      delete tokens[chart];
      delete tokens[source];

      expect(validateTheme(theme(tokens)).findings).toEqual([
        expect.objectContaining({
          code: "missing-override",
          variables: [source, palette],
        }),
        expect.objectContaining({
          code: "missing-override",
          variables: [chart, source],
        }),
      ]);

      tokens[source] = "white";
      expect(validateTheme(theme(tokens)).findings).toContainEqual(
        expect.objectContaining({
          code: "contrast-failure",
          variables: [text, "--dn-color-depth-0"],
        }),
      );

      tokens[chart] = "black";
      expect(validateTheme(theme(tokens)).findings).toEqual([]);
    },
  );

  it("accepts optional stripe aliases to signed depth colors", () => {
    const tokens = values();
    tokens["--dn-color-depth-stripe--1"] = "var(--dn-color-depth--2)";
    tokens["--dn-color-depth-stripe-0"] = "initial";
    expect(validateTheme(theme(tokens)).findings).toEqual([]);
  });

  it("rejects stripe colors outside the audited depth fills", () => {
    const tokens = values();
    tokens["--dn-color-depth-stripe--1"] = "var(--dn-color-surface)";
    tokens["--dn-color-depth-stripe-0"] = "#ff0000";
    tokens["--dn-color-depth-stripe-1"] = "var(--dn-color-depth-7)";
    const report = validateTheme(theme(tokens));
    expect(
      report.findings.map(({ code, variables }) => [code, ...variables]),
    ).toEqual([
      ["invalid-value", "--dn-color-depth-stripe--1"],
      ["invalid-value", "--dn-color-depth-stripe-0"],
      ["invalid-value", "--dn-color-depth-stripe-1"],
    ]);
  });

  it("merges repeated rules for the same concrete palette", () => {
    const shared = {};
    const colors = {};
    for (const variable of densityThemeVariables.filter(
      ({ name }) => name in values(),
    ))
      (variable.valueType === "color" ? colors : shared)[variable.name] =
        values()[variable.name];
    const report = validateTheme(
      `${theme(shared)}\n${theme(colors, ':where([data-dn-theme="test"])')}`,
    );
    expect(report.findings).toEqual([]);
    expect(report.themes).toEqual([{ id: "test" }]);
  });

  it("selects a requested concrete palette without mixing another palette", () => {
    const css = `${theme()}\n${theme(values(), ':where([data-dn-theme="other"])')}`;
    const report = validateTheme(css, { theme: "other" });
    expect(report.findings).toEqual([]);
    expect(report.themes).toEqual([{ id: "other" }]);
  });

  it("tracks completeness separately for each palette", () => {
    const tokens = values();
    delete tokens["--dn-color-text"];
    const report = validateTheme(
      `${theme()}\n${theme(tokens, ':where([data-dn-theme="other"])')}`,
    );
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        code: "missing-variable",
        theme: "other",
        variables: ["--dn-color-text"],
      }),
    );
  });

  it("resolves helper variables, fallbacks, aliases, and modern CSS colors", () => {
    const tokens = values();
    tokens["--helper"] = "oklch(0% 0 0)";
    tokens["--dn-color-text"] = "var(--helper)";
    tokens["--dn-color-text-secondary"] =
      "var(--absent, color-mix(in srgb, black, black))";
    tokens["--dn-color-text-tertiary"] = "rgb(from black r g b)";
    expect(validateTheme(theme(tokens)).findings).toEqual([]);
  });

  it("reports cycles, missing references, invalid colors, and reserved names with locations", () => {
    const tokens = values();
    tokens["--dn-color-text"] = "var(--cycle)";
    tokens["--cycle"] = "var(--dn-color-text)";
    tokens["--dn-color-focus"] = "var(--missing)";
    tokens["--dn-color-accent"] = "not-a-color";
    tokens["--dn-made-up"] = "white";
    const report = validateTheme(theme(tokens), { from: "example.css" });
    for (const code of [
      "unresolved-variable",
      "invalid-value",
      "unknown-variable",
    ])
      expect(report.findings.some((finding) => finding.code === code)).toBe(
        true,
      );
    expect(
      report.findings.find(({ code }) => code === "invalid-value").location,
    ).toEqual(
      expect.objectContaining({
        file: "example.css",
        line: expect.any(Number),
        column: expect.any(Number),
      }),
    );
  });

  it("reports reserved typos in additional rules for a palette", () => {
    const report = validateTheme(
      `${theme()}\n:where([data-dn-theme="test"]) { --dn-made-up: white; }`,
    );
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        code: "unknown-variable",
        variables: ["--dn-made-up"],
      }),
    );
  });

  it("does not use a fallback to hide a cyclic custom-property definition", () => {
    const tokens = values();
    tokens["--dn-color-text"] = "var(--helper, black)";
    tokens["--helper"] = "var(--dn-color-text)";
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({
        code: "unresolved-variable",
        variables: ["--dn-color-text"],
      }),
    );
  });

  it("detects cycles inside unused fallback branches", () => {
    const tokens = values();
    tokens["--base"] = "black";
    tokens["--helper"] = "var(--base, var(--helper))";
    tokens["--dn-color-text"] = "var(--helper)";
    expect(validateTheme(theme(tokens)).findings).toContainEqual(
      expect.objectContaining({
        code: "unresolved-variable",
        variables: ["--dn-color-text"],
      }),
    );
  });

  it("rejects invalid appearance values beyond colors", () => {
    const tokens = values();
    tokens["--dn-size-md-font"] = "red";
    tokens["--dn-padding-factor"] = "1px";
    tokens["--dn-font-family"] = "12px";
    tokens["--dn-shadow-sm"] = "banana";
    const invalid = validateTheme(theme(tokens)).findings.filter(
      ({ code }) => code === "invalid-value",
    );
    expect(invalid).toHaveLength(4);
  });

  it("composites translucent foregrounds and never assumes an alpha background backdrop", () => {
    const tokens = values();
    tokens["--dn-color-text"] = "rgb(0 0 0 / 10%)";
    tokens["--dn-color-depth-2"] = "rgb(255 255 255 / 50%)";
    const report = validateTheme(theme(tokens));
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        code: "contrast-failure",
        ratio: expect.any(Number),
        minimum: 4.5,
      }),
    );
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        code: "unresolved-contrast",
        variables: expect.arrayContaining(["--dn-color-depth-2"]),
      }),
    );
    expect(
      contrastRatio([0, 0, 0, 0.5], [255, 255, 255, 0.5], [255, 255, 255, 1]),
    ).toBeCloseTo(3.97665, 4);
    expect(contrastRatio([0, 0, 0, 1], [255, 255, 255, 0.5])).toBeNull();
  });

  it("reports syntax, unsupported scopes, important declarations, and unknown targets", () => {
    expect(validateTheme(":root {").findings[0].code).toBe("css-syntax");
    expect(
      validateTheme(
        `@media (prefers-color-scheme: dark) { ${theme()} }`,
      ).findings.some(({ code }) => code === "unsupported-scope"),
    ).toBe(true);
    expect(
      validateTheme(".button { --dn-color-text: red }").findings.some(
        ({ code }) => code === "unsupported-scope",
      ),
    ).toBe(true);
    expect(
      validateTheme(
        theme({ ...values(), "--dn-color-text": "black !important" }),
      ).findings.some(({ code }) => code === "unsupported-important"),
    ).toBe(true);
    expect(validateTheme(theme(), { theme: "absent" }).findings[0].code).toBe(
      "missing-theme",
    );
  });
});
