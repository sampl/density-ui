import { createHash } from "node:crypto";
import { cp, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

export const PUBLIC_DOCUMENTATION_FILES = [
  "density-base-ui/README.md",
  "density-css/README.md",
];

export async function readPublicDocumentation(repositoryRoot) {
  return Promise.all(
    PUBLIC_DOCUMENTATION_FILES.map(async (relativePath) => {
      const content = await readFile(
        path.join(repositoryRoot, relativePath),
        "utf8",
      );
      return {
        path: relativePath,
        sourcePath: path.join(repositoryRoot, relativePath),
        content,
        sha256: hashContent(content),
      };
    }),
  );
}

export async function snapshotDocumentation(documentation, directory) {
  await mkdir(directory, { recursive: true });
  await Promise.all(
    documentation.map((document) =>
      cp(
        document.sourcePath,
        path.join(directory, document.path.replaceAll("/", "__")),
      ),
    ),
  );
}

export function documentationHashes(documentation) {
  return documentation.map(({ path: file, sha256 }) => ({
    path: file,
    sha256,
  }));
}

export function hashContent(content) {
  return createHash("sha256").update(content).digest("hex");
}
