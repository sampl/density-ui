import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SKIPPED_DIRECTORIES = new Set([
  ".astro",
  ".git",
  "artifacts",
  "build",
  "coverage",
  "dist",
  "node_modules",
]);
const TEST_FILE_PATTERN = /\.test\.(?:[cm]?js|tsx?)$/;
// test("…"), it("…"), and modifiers such as test.each(…)("…") or it.skip("…").
const TEST_CASE_PATTERN =
  /(?:^|[^.\w])(?:test|it)(?:\.(?:each|skip|only|concurrent|todo)[^(]*)?\(\s*["'`]/g;

/** Walks up from the working directory to the pnpm workspace root. */
export function findRepoRoot(start = process.cwd()): string {
  let directory = start;
  while (!existsSync(join(directory, "pnpm-workspace.yaml"))) {
    const parent = dirname(directory);
    if (parent === directory) return start;
    directory = parent;
  }
  return directory;
}

function* testFiles(directory: string): Generator<string> {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIPPED_DIRECTORIES.has(entry.name)) {
        yield* testFiles(join(directory, entry.name));
      }
    } else if (TEST_FILE_PATTERN.test(entry.name)) {
      yield join(directory, entry.name);
    }
  }
}

/** Counts test cases declared in the repository's test files at build time. */
export function countRepoTests(root = findRepoRoot()): number {
  let count = 0;
  for (const file of testFiles(root)) {
    count += readFileSync(file, "utf8").match(TEST_CASE_PATTERN)?.length ?? 0;
  }
  return count;
}
