import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkPackage } from "./check-package.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
process.chdir(root);
function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return result.stdout.trim();
}
export async function inspectArchive(archive) {
  const directory = await mkdtemp(path.join(os.tmpdir(), "density-archive-"));
  try {
    const files = run("tar", ["-tzf", archive]).split("\n");
    for (const file of files) {
      if (
        !/^package\/(dist\/|skills\/|package.json$|README.md$|src\/theme\/THIRD_PARTY_NOTICES.md$)/.test(
          file,
        )
      )
        throw new Error(`Unexpected packed file: ${file}`);
      if (file.endsWith("SKILL.md") && file !== "package/skills/SKILL.md")
        throw new Error("Only one consumer skill may ship");
    }
    run("tar", ["-xzf", archive, "-C", directory]);
    await checkPackage(path.join(directory, "package"));
    return files.length;
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
export async function packLocal() {
  const manifest = JSON.parse(await readFile("package.json", "utf8"));
  const destination = path.join(root, "artifacts/packages");
  await mkdir(destination, { recursive: true });
  const archive = path.join(destination, `density-ui-${manifest.version}.tgz`);
  try {
    await access(archive);
    throw new Error(
      `Archive already exists: ${archive}. Bump the version; never overwrite a delivered snapshot.`,
    );
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const build = spawnSync("pnpm", ["build:package"], {
    stdio: "inherit",
    cwd: root,
  });
  if (build.status !== 0) throw new Error("Package build failed");
  const temporary = await mkdtemp(path.join(os.tmpdir(), "density-pack-"));
  try {
    run("pnpm", ["pack", "--pack-destination", temporary]);
    const packed = path.join(temporary, path.basename(archive));
    const fileCount = await inspectArchive(packed);
    const bytes = await readFile(packed);
    const record = {
      version: manifest.version,
      sourceCommit: run("git", ["rev-parse", "HEAD"]),
      workingTreeDirty: Boolean(run("git", ["status", "--porcelain"])),
      sha256: createHash("sha256").update(bytes).digest("hex"),
      archiveBytes: bytes.length,
      fileCount,
      createdAt: new Date().toISOString(),
      checks: [
        "compiled package build",
        "export and dependency inspection",
        "archive allowlist and skill links",
      ],
      acceptanceReport: `density-ui-${manifest.version}.verification.json`,
    };
    await rename(packed, archive);
    await writeFile(`${archive}.json`, JSON.stringify(record, null, 2) + "\n");
    console.log(
      `Created ${archive} (${bytes.length} bytes, ${fileCount} files)`,
    );
    return archive;
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}
if (process.argv[1]?.endsWith("pack-local.mjs")) await packLocal();
