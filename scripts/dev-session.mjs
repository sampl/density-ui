// Keep package builds and preview lifetimes in one queue: builds clean the shared distribution.
export function createPreviewSession(operations, { debounceMs = 200 } = {}) {
  let closed = false;
  let dirty = false;
  let timer;
  let running;
  let closing;

  async function drain() {
    while (dirty && !closed) {
      dirty = false;
      await operations.stop();
      if (closed) return;
      try {
        await operations.build();
      } catch (error) {
        if (!closed) operations.onBuildError(error);
        continue;
      }
      if (closed || dirty) continue;
      await operations.start();
      if (!closed && !dirty) operations.onReady();
    }
  }

  function launch() {
    if (closed || running) return;
    running = drain()
      .catch((error) => {
        if (!closed) {
          operations.onFatal(error);
          void close();
        }
      })
      .finally(() => {
        running = undefined;
        if (dirty && !closed) launch();
      });
  }

  function invalidate() {
    if (closed) return;
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(launch, debounceMs);
  }

  function close() {
    if (closing) return closing;
    closed = true;
    clearTimeout(timer);
    closing = (async () => {
      await operations.dispose();
      await running;
    })();
    return closing;
  }

  return {
    start() {
      if (closed) return;
      dirty = true;
      launch();
    },
    invalidate,
    close,
    async settled() {
      await running;
    },
  };
}
