import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function renderGallery(artifactsDirectory, outputFile) {
  const records = await readRecords(artifactsDirectory);
  const cards = records
    .map((record) => {
      const screenshot = record.artifacts.screenshot
        ? relativeUrl(outputFile, record.artifacts.screenshot)
        : null;
      const gates = record.gates
        .map(
          (gate) =>
            `<li class="${gate.passed ? "pass" : "fail"}">${escapeHtml(gate.gate)}: ${gate.passed ? "pass" : "fail"}</li>`,
        )
        .join("");
      return `<article><h2>${escapeHtml(record.promptId)}</h2><p>${escapeHtml(record.context)} · <strong>${escapeHtml(record.review.verdict)}</strong></p>${screenshot ? `<img src="${escapeHtml(screenshot)}" alt="${escapeHtml(record.promptId)} evaluation screenshot">` : "<p>No screenshot captured.</p>"}<h3>Hard gates</h3><ul>${gates}</ul><h3>Review</h3><pre>${escapeHtml(JSON.stringify(record.review, null, 2))}</pre><p><a href="${escapeHtml(relativeUrl(outputFile, path.join(record.artifacts.directory, "result.json")))}">Result record</a></p></article>`;
    })
    .join("");
  await mkdir(path.dirname(outputFile), { recursive: true });
  await writeFile(
    outputFile,
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Density eval runs</title><style>body{font:16px system-ui;margin:2rem;background:#f5f5f5;color:#111}main{max-width:1440px;margin:auto}article{background:white;padding:1rem;margin:1rem 0;border:1px solid #ddd}img{width:100%;border:1px solid #ccc}.pass{color:#176b2c}.fail{color:#a21c1c}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style><main><h1>Density eval runs</h1><p>${records.length} result record(s)</p>${cards || "<p>No run records found.</p>"}</main></html>`,
  );
}

async function readRecords(directory) {
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    const records = await Promise.all(
      entries
        .filter((entry) => entry.isDirectory() && entry.name !== "retries")
        .map(async (entry) => {
          const entryDirectory = path.join(directory, entry.name);
          try {
            return JSON.parse(
              await readFile(path.join(entryDirectory, "result.json"), "utf8"),
            );
          } catch {
            return readRecords(entryDirectory);
          }
        }),
    );
    return records
      .flat(Infinity)
      .filter(Boolean)
      .sort((left, right) =>
        left.timestamps.startedAt.localeCompare(right.timestamps.startedAt),
      );
  } catch {
    return [];
  }
}

function relativeUrl(from, to) {
  return path
    .relative(path.dirname(from), to)
    .split(path.sep)
    .map(encodeURIComponent)
    .join("/");
}
function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
}
