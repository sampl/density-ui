#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { validateTheme } from "./validate.mjs";

const usage = `Usage: density-theme-check <file.css> [more.css ...] [options]

  --mode light|dark|both          Required appearances (default: infer from CSS)
  --theme <id>                   Validate a named theme only
  --fail-on error|warning|none    Exit threshold (default: error)
  --json                         Print structured reports
  --help                         Print this help
`;

export const runThemeCheck = async (args, output = {}) => {
  const stdout = output.stdout ?? ((text) => process.stdout.write(text));
  const stderr = output.stderr ?? ((text) => process.stderr.write(text));
  const options = {};
  const files = [];
  let json = false;
  let failOn = "error";
  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === "--help") {
      stdout(usage);
      return 0;
    }
    if (argument === "--json") {
      json = true;
      continue;
    }
    if (["--mode", "--theme", "--fail-on"].includes(argument)) {
      const value = args[++index];
      if (
        !value ||
        value.startsWith("--") ||
        (argument === "--mode" && !["light", "dark", "both"].includes(value)) ||
        (argument === "--fail-on" &&
          !["error", "warning", "none"].includes(value))
      ) {
        stderr(`Invalid value for ${argument}.\n${usage}`);
        return 2;
      }
      if (argument === "--fail-on") failOn = value;
      else options[argument.slice(2)] = value;
    } else if (argument.startsWith("-")) {
      stderr(`Unknown option ${argument}.\n${usage}`);
      return 2;
    } else files.push(argument);
  }
  if (!files.length) {
    stderr(usage);
    return 2;
  }
  const reports = [];
  let readError = false;
  for (const file of files) {
    try {
      reports.push({
        file,
        ...validateTheme(await readFile(file, "utf8"), {
          ...options,
          from: file,
        }),
      });
    } catch (error) {
      stderr(`Cannot validate ${file}: ${error.message}\n`);
      readError = true;
    }
  }
  if (json) stdout(`${JSON.stringify(reports, null, 2)}\n`);
  else
    for (const report of reports) {
      if (!report.findings.length)
        stdout(`${report.file}: theme checks passed.\n`);
      for (const finding of report.findings) {
        const location = finding.location
          ? `:${finding.location.line}:${finding.location.column}`
          : "";
        const context = [finding.theme, finding.appearance]
          .filter(Boolean)
          .join("/");
        stdout(
          `${report.file}${location}: ${finding.severity} ${finding.code}${context ? ` [${context}]` : ""}: ${finding.message}\n`,
        );
      }
    }
  if (readError) return 2;
  return failOn !== "none" &&
    reports.some((report) =>
      report.findings.some(
        (finding) => failOn === "warning" || finding.severity === "error",
      ),
    )
    ? 1
    : 0;
};

const isMain = () => {
  try {
    return (
      Boolean(process.argv[1]) &&
      realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
    );
  } catch {
    return false;
  }
};
if (isMain()) process.exitCode = await runThemeCheck(process.argv.slice(2));
