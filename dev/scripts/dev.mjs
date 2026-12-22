import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { request } from "node:http";
import { connect } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";
import { createPreviewSession } from "./dev-session.mjs";

export const previews = [
  { name: "Components", directory: "previews/components", port: 5173 },
  { name: "Examples", directory: "previews/examples", port: 5174 },
  { name: "Themes", directory: "previews/theme", port: 5175 },
  { name: "Core", directory: "previews/core", port: 5176 },
  { name: "Website", directory: "www", port: 7210 },
];

function occupied(port, host) {
  return new Promise((resolve) => {
    const socket = connect({ port, host });
    socket.setTimeout(500);
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("error", () => resolve(false));
    socket.once("timeout", () => {
      socket.destroy();
      resolve(false);
    });
  });
}

function responds(port) {
  return new Promise((resolve) => {
    const probe = request(`http://localhost:${port}/`, (response) => {
      response.resume();
      resolve(response.statusCode >= 200 && response.statusCode < 400);
    });
    probe.setTimeout(1000, () => probe.destroy());
    probe.once("error", () => resolve(false));
    probe.end();
  });
}

function spawnCommand(args, root) {
  const child = spawn("pnpm", args, {
    cwd: root,
    stdio: "inherit",
    detached: process.platform !== "win32",
  });
  let stopped = false;
  const done = new Promise((resolve) => {
    child.once("error", (error) => resolve({ error }));
    child.once("exit", (code, signal) => resolve({ code, signal }));
  });
  function signal(name) {
    if (!child.pid) return;
    try {
      if (process.platform === "win32") child.kill(name);
      else process.kill(-child.pid, name);
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  }
  return {
    done,
    get stopped() {
      return stopped;
    },
    async stop() {
      stopped = true;
      signal("SIGTERM");
      // pnpm can exit before its descendants, so terminate the whole owned group.
      await Promise.race([done, delay(2000)]);
      signal("SIGKILL");
      await done;
    },
  };
}

// Runtime injection keeps smoke checks isolated from occupied development ports and shared builds.
export async function runPreviews(
  root = fileURLToPath(new URL("../../", import.meta.url)),
  {
    apps = previews,
    buildPackage,
    watchDirectories = ["src", "dev/scripts"],
    watchFiles = [],
    rootInputs = [
      "package.json",
      "pnpm-lock.yaml",
      "pnpm-workspace.yaml",
      "tsconfig.json",
      "tsconfig.build.json",
    ],
  } = {},
) {
  const watchers = [];
  let servers = [];
  let builder;
  let startup;
  let disposed = false;
  let session;

  async function stop() {
    startup?.abort();
    const owned = servers;
    servers = [];
    await Promise.all(owned.map(({ process: child }) => child.stop()));
  }

  function fatal(error) {
    console.error(`Preview startup failed: ${error.message}`);
    if (error.code === "EMFILE")
      console.error(
        "The file watcher limit was reached. Close unused development servers and retry.",
      );
    process.exitCode = 1;
  }

  session = createPreviewSession({
    stop,
    async build() {
      console.log("Building Density before starting previews…");
      if (buildPackage) return buildPackage();
      const child = spawnCommand(["build:package"], root);
      builder = child;
      const result = await child.done;
      if (builder === child) builder = undefined;
      if (result.error) throw result.error;
      if (result.code !== 0)
        throw new Error(
          `Package build exited with ${result.signal ?? result.code}.`,
        );
    },
    async start() {
      startup = new AbortController();
      const signal = startup.signal;
      for (const app of apps) {
        if (signal.aborted) return;
        if (
          (await occupied(app.port, "127.0.0.1")) ||
          (await occupied(app.port, "::1"))
        )
          throw new Error(`${app.name}: port ${app.port} is already in use.`);
      }
      if (signal.aborted) return;
      for (const app of apps) {
        const child = spawnCommand(
          app.args ?? ["--dir", app.directory, "dev:app"],
          root,
        );
        const server = { ...app, process: child, exited: false };
        servers.push(server);
        void child.done.then((result) => {
          server.exited = true;
          if (!child.stopped && !disposed) {
            fatal(
              new Error(
                `${app.name} (port ${app.port}) exited: ${result.error?.message ?? result.signal ?? result.code}.`,
              ),
            );
            void session.close();
          }
        });
      }
      await Promise.all(
        servers.map(async (app) => {
          const deadline = Date.now() + 60_000;
          while (!signal.aborted && !app.exited) {
            if (await responds(app.port)) return;
            if (Date.now() >= deadline)
              throw new Error(
                `${app.name} (port ${app.port}) did not become ready within 60 seconds.`,
              );
            await delay(200, undefined, { signal }).catch(() => {});
          }
          if (!signal.aborted)
            throw new Error(
              `${app.name} (port ${app.port}) stopped during startup.`,
            );
        }),
      );
    },
    onReady() {
      console.log("\nDensity previews are ready:");
      for (const app of apps)
        console.log(`  ${app.name}: http://localhost:${app.port}/`);
      console.log(
        "\nShared package edits rebuild and restart previews. Refresh tabs if needed.",
      );
    },
    onBuildError(error) {
      console.error(
        `Package build failed: ${error.message}\nWaiting for another source edit…`,
      );
    },
    onFatal: fatal,
    async dispose() {
      disposed = true;
      for (const watcher of watchers) watcher.close();
      await Promise.all([stop(), builder?.stop()]);
      process.off("SIGINT", shutdown);
      process.off("SIGTERM", shutdown);
    },
  });

  function shutdown() {
    void session.close().catch(fatal);
  }
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  try {
    for (const directory of watchDirectories) {
      watchers.push(
        watch(path.resolve(root, directory), { recursive: true }, () =>
          session.invalidate(),
        ),
      );
    }
    for (const file of watchFiles) {
      watchers.push(
        watch(path.resolve(root, file), () => session.invalidate()),
      );
    }
    const inputs = new Set(rootInputs);
    if (inputs.size > 0) {
      watchers.push(
        watch(root, (_event, filename) => {
          if (filename && inputs.has(filename.toString())) session.invalidate();
        }),
      );
    }
    for (const watcher of watchers)
      watcher.on("error", (error) => {
        fatal(error);
        void session.close();
      });
    session.start();
  } catch (error) {
    fatal(error);
    await session.close();
  }
  return session;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  await runPreviews();
}
