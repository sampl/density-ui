import { describe, expect, it } from "vitest";
import { mkdtemp, writeFile, rm, symlink } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import path from "node:path";
import { runThemeCheck } from "../../../src/theme/cli.mjs";

const invoke = async (args) => {
  const out = [];
  const err = [];
  const status = await runThemeCheck(args, {
    stdout: (text) => out.push(text),
    stderr: (text) => err.push(text),
  });
  return { status, out: out.join(""), err: err.join("") };
};

describe("theme check CLI", () => {
  it("executes directly and through an installed bin symlink", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "density-theme-bin-"));
    const entry = fileURLToPath(
      new URL("../../../src/theme/cli.mjs", import.meta.url),
    );
    const executable = path.join(directory, "density-theme-check");
    try {
      await symlink(entry, executable);
      for (const file of [entry, executable]) {
        const { stdout } = await promisify(execFile)(process.execPath, [
          file,
          "--help",
        ]);
        expect(stdout).toContain("Usage: density-theme-check");
      }
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
  it("prints help and rejects invalid arguments", async () => {
    expect((await invoke(["--help"])).status).toBe(0);
    for (const args of [
      [],
      ["--mode", "dark"],
      ["--fail-on", "anything"],
      ["--unknown"],
    ])
      expect((await invoke(args)).status).toBe(2);
  });

  it("returns readable file errors without a stack trace", async () => {
    const result = await invoke(["/missing/theme.css"]);
    expect(result.status).toBe(2);
    expect(result.err).toContain("/missing/theme.css");
    expect(result.err).not.toContain("at runThemeCheck");
  });

  it("reports JSON findings and honors fail-on without suppressing findings", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "density-theme-cli-"));
    const filename = path.join(directory, "theme.css");
    try {
      await writeFile(filename, ":root { --dn-color-text: white; }");
      const failed = await invoke([filename, "--json"]);
      const allowed = await invoke([filename, "--json", "--fail-on", "none"]);
      expect(failed.status).toBe(1);
      expect(allowed.status).toBe(0);
      expect(JSON.parse(failed.out)[0].findings).toEqual(
        JSON.parse(allowed.out)[0].findings,
      );
      expect(JSON.parse(failed.out)[0].file).toBe(filename);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  it("reports fallback warnings and fails on them only at the warning threshold", async () => {
    const filename = fileURLToPath(
      new URL(
        "../../../src/theme/themes/density-redmond-95.css",
        import.meta.url,
      ),
    );
    const allowed = await invoke([filename, "--json"]);
    const failed = await invoke([filename, "--json", "--fail-on", "warning"]);
    const ignored = await invoke([filename, "--json", "--fail-on", "none"]);

    expect([allowed.status, failed.status, ignored.status]).toEqual([0, 1, 0]);
    expect(failed.out).toBe(allowed.out);
    expect(ignored.out).toBe(allowed.out);
    const [report] = JSON.parse(allowed.out);
    expect(report.valid).toBe(true);
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        code: "missing-override",
        severity: "warning",
        variables: expect.arrayContaining(["--dn-color-destructive"]),
      }),
    );
  });
});
