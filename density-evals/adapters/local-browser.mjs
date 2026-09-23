import { access, mkdtemp, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import os from "node:os";
import path from "node:path";

const CHROME_EXECUTABLE =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const HOST = "127.0.0.1";

export async function captureScreenshot({ directory, output, viewport }) {
  if (viewport.width !== 1440 || viewport.height !== 900)
    throw new Error(
      "Local browser adapter only supports the required 1440×900 viewport",
    );
  await access(CHROME_EXECUTABLE);
  const chromeProfile = await mkdtemp(
    path.join(os.tmpdir(), "density-evals-chrome-"),
  );
  const { server, url } = await startViteServer(directory);
  try {
    await waitForServer(url);
    const chrome = spawn(
      CHROME_EXECUTABLE,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        `--user-data-dir=${chromeProfile}`,
        `--window-size=${viewport.width},${viewport.height}`,
        `--screenshot=${output}`,
        url,
      ],
      { detached: true, stdio: "ignore" },
    );
    try {
      await waitForFile(output);
    } finally {
      await stop(chrome);
    }
    return output;
  } finally {
    await stop(server);
    await rm(chromeProfile, { recursive: true, force: true });
  }
}

export async function startViteServer(
  directory,
  spawnProcess = spawn,
  findPort = findAvailablePort,
) {
  // Reserve a distinct loopback port before launching Vite. Vite treats port 0
  // as its default port, so it cannot choose one itself through the CLI.
  const port = await findPort();
  const server = spawnProcess(
    "pnpm",
    ["exec", "vite", "--host", HOST, "--port", String(port), "--strictPort"],
    {
      cwd: directory,
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  try {
    return { server, url: await waitForViteUrl(server) };
  } catch (error) {
    await stop(server);
    throw error;
  }
}

export function findAvailablePort() {
  return new Promise((resolve, reject) => {
    const reservation = createServer();
    reservation.once("error", reject);
    reservation.listen(0, HOST, () => {
      const address = reservation.address();
      if (!address || typeof address === "string") {
        reservation.close(() =>
          reject(new Error("Could not reserve a loopback port for Vite")),
        );
        return;
      }
      reservation.close((error) =>
        error ? reject(error) : resolve(address.port),
      );
    });
  });
}

async function main() {
  const input = JSON.parse(await readStdin());
  process.stdout.write(
    `${JSON.stringify({ screenshot: await captureScreenshot(input) })}\n`,
  );
}

async function stop(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  // pnpm launches Vite as a child. Its own process group ensures a failed
  // capture cannot strand the server and keep the evaluation process alive.
  process.kill(-child.pid, "SIGTERM");
  const closed = await Promise.race([
    new Promise((resolve) => child.once("close", () => resolve(true))),
    new Promise((resolve) => setTimeout(() => resolve(false), 2_000)),
  ]);
  if (!closed && child.exitCode === null && child.signalCode === null)
    process.kill(-child.pid, "SIGKILL");
}

async function waitForServer(url) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      /* Vite is starting. */
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

export function waitForViteUrl(server) {
  return new Promise((resolve, reject) => {
    let output = "";
    const timeout = setTimeout(
      () =>
        finish(new Error("Timed out waiting for Vite to report its local URL")),
      6_000,
    );
    const onOutput = (chunk) => {
      output += chunk;
      const match = output.match(/https?:\/\/127\.0\.0\.1:\d+\/?/);
      if (match) finish(null, match[0]);
    };
    const onClose = (exitCode) =>
      finish(
        new Error(
          `Vite exited before reporting its local URL (exit ${exitCode ?? "unknown"})`,
        ),
      );
    const finish = (error, url) => {
      clearTimeout(timeout);
      server.stdout?.off("data", onOutput);
      server.stderr?.off("data", onOutput);
      server.off("close", onClose);
      if (error) reject(error);
      else resolve(url);
    };
    server.stdout?.on("data", onOutput);
    server.stderr?.on("data", onOutput);
    server.once("close", onClose);
  });
}

async function waitForFile(file) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      await access(file);
      return;
    } catch {
      /* Chrome is drawing the page. */
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for Chrome screenshot ${file}`);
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
