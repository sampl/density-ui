import assert from "node:assert/strict";
import { afterEach, test, vi } from "vitest";
import { createPreviewSession } from "./dev-session.mjs";
import { previews, runPreviews } from "./dev.mjs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

function harness(overrides = {}) {
  const events = [];
  const session = createPreviewSession({
    stop: async () => {
      events.push("stop");
    },
    build: async () => {
      events.push("build");
    },
    start: async () => {
      events.push("start");
    },
    onReady: () => {
      events.push("ready");
    },
    onBuildError: () => {
      events.push("build error");
    },
    onFatal: () => {
      events.push("fatal");
    },
    dispose: async () => {
      events.push("dispose");
    },
    ...overrides,
  });
  return { events, session };
}

afterEach(() => vi.useRealTimers());

test("builds once before starting previews and stops servers before rebuilding", async () => {
  vi.useFakeTimers();
  const { events, session } = harness();
  session.start();
  await session.settled();
  assert.deepEqual(events, ["stop", "build", "start", "ready"]);
  session.invalidate();
  await vi.advanceTimersByTimeAsync(200);
  await session.settled();
  assert.deepEqual(events.slice(4), ["stop", "build", "start", "ready"]);
  await session.close();
});

test("coalesces bursts and never overlaps builds", async () => {
  vi.useFakeTimers();
  const building = deferred();
  let calls = 0;
  const { events, session } = harness({
    build: async () => {
      calls += 1;
      if (calls === 1) await building.promise;
    },
  });
  session.start();
  await Promise.resolve();
  session.invalidate();
  session.invalidate();
  await vi.advanceTimersByTimeAsync(500);
  assert.equal(calls, 1);
  assert.ok(!events.includes("start"));
  building.resolve();
  await session.settled();
  assert.equal(calls, 2);
  assert.equal(events.filter((event) => event === "start").length, 1);
  await session.close();
});

test("debounces edits while idle", async () => {
  vi.useFakeTimers();
  const { events, session } = harness();
  session.start();
  await session.settled();
  session.invalidate();
  await vi.advanceTimersByTimeAsync(150);
  session.invalidate();
  await vi.advanceTimersByTimeAsync(150);
  assert.equal(events.filter((event) => event === "build").length, 1);
  await vi.advanceTimersByTimeAsync(50);
  assert.equal(events.filter((event) => event === "build").length, 2);
  await session.close();
});

test("a failed build leaves previews stopped and the next edit recovers", async () => {
  vi.useFakeTimers();
  let calls = 0;
  const { events, session } = harness({
    build: async () => {
      if (++calls === 1) throw new Error("Invalid source");
    },
  });
  session.start();
  await session.settled();
  assert.deepEqual(events, ["stop", "build error"]);
  session.invalidate();
  await vi.advanceTimersByTimeAsync(200);
  await session.settled();
  assert.deepEqual(events.slice(2), ["stop", "start", "ready"]);
  await session.close();
});

test("startup failure disposes sibling servers", async () => {
  const { events, session } = harness({
    start: async () => {
      throw new Error("Port conflict");
    },
  });
  session.start();
  await session.settled();
  await session.close();
  assert.deepEqual(events, ["stop", "build", "fatal", "dispose"]);
});

test("shutdown cancels pending rebuilds and is idempotent", async () => {
  vi.useFakeTimers();
  const { events, session } = harness();
  session.start();
  await session.settled();
  session.invalidate();
  await Promise.all([session.close(), session.close()]);
  session.invalidate();
  session.start();
  await vi.advanceTimersByTimeAsync(500);
  assert.deepEqual(events, ["stop", "build", "start", "ready", "dispose"]);
});

test("shutdown during a build waits for disposal and never starts previews", async () => {
  const building = deferred();
  const { events, session } = harness({
    build: () => building.promise,
    dispose: async () => {
      events.push("dispose");
      building.reject(new Error("Build terminated"));
    },
  });
  session.start();
  await Promise.resolve();
  await session.close();
  assert.deepEqual(events, ["stop", "dispose"]);
});

test("shutdown during startup never announces readiness", async () => {
  const starting = deferred();
  const { events, session } = harness({
    start: () => starting.promise,
    dispose: async () => {
      events.push("dispose");
      starting.resolve();
    },
  });
  session.start();
  await Promise.resolve();
  await Promise.resolve();
  await session.close();
  assert.deepEqual(events, ["stop", "build", "dispose"]);
});

test("the five preview URLs have stable, distinct ports", () => {
  assert.deepEqual(
    previews.map(({ directory, port }) => [directory, port]),
    [
      ["previews/components", 5173],
      ["previews/examples", 5174],
      ["previews/theme", 5175],
      ["previews/core", 5176],
      ["www", 7210],
    ],
  );
  assert.equal(new Set(previews.map(({ port }) => port)).size, previews.length);
});

test("runtime watches isolated inputs without touching the package build", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "density-preview-watch-"));
  const fixture = path.join(root, "fixture.txt");
  await writeFile(fixture, "initial");
  const output = vi.spyOn(console, "log").mockImplementation(() => {});
  let builds = 0;
  let session;
  try {
    session = await runPreviews(root, {
      apps: [],
      buildPackage: async () => {
        builds += 1;
      },
      watchDirectories: [],
      watchFiles: [fixture],
      rootInputs: [],
    });
    await session.settled();
    assert.equal(builds, 1);
    await writeFile(fixture, "edited");
    await vi.waitFor(() => assert.equal(builds, 2));
    await session.settled();
    await session.close();
    await writeFile(fixture, "after close");
    assert.equal(builds, 2);
  } finally {
    await session?.close();
    output.mockRestore();
    await rm(root, { recursive: true, force: true });
  }
});
