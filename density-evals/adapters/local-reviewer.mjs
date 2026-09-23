import { readFile } from "node:fs/promises";

export async function reviewScreenshot(screenshot) {
  const dimensions = pngDimensions(await readFile(screenshot));
  if (dimensions.width !== 1440 || dimensions.height !== 900) {
    return review(
      "fail",
      1,
      ["overflow_clipping_layout"],
      `The capture is ${dimensions.width}×${dimensions.height}; the required viewport is 1440×900.`,
    );
  }
  return review(
    "needs_work",
    3,
    ["other"],
    "The local reviewer verified a valid 1440×900 PNG, but it cannot truthfully judge visual fidelity, hierarchy, or accessibility from image dimensions alone. Use a calibrated human or vision reviewer before treating this fixture as a pass.",
  );
}

function review(verdict, score, categories, recommendation) {
  return {
    verdict,
    score,
    categories,
    attributions: [
      {
        source: "unclear",
        detail:
          "Deterministic local review is limited to screenshot validity and required dimensions.",
      },
    ],
    recommendations: [recommendation],
    config: { id: "local-png-dimension-reviewer-v1", deterministic: true },
  };
}

function pngDimensions(buffer) {
  const signature = "89504e470d0a1a0a";
  if (
    buffer.length < 24 ||
    buffer.subarray(0, 8).toString("hex") !== signature ||
    buffer.subarray(12, 16).toString("ascii") !== "IHDR"
  )
    throw new Error("Screenshot is not a valid PNG with an IHDR header");
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

async function main() {
  const input = JSON.parse(await readStdin());
  process.stdout.write(
    `${JSON.stringify(await reviewScreenshot(input.screenshot))}\n`,
  );
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let body = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      body += chunk;
    });
    process.stdin.on("end", () => resolve(body));
    process.stdin.on("error", reject);
  });
}

if (import.meta.url === new URL(process.argv[1], "file:").href)
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
