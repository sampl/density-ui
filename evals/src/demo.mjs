import { createReadStream } from "node:fs";
import { access, readdir, readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { URL } from "node:url";

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

export async function readDemoApps(runDirectory) {
  const entries = await readdir(runDirectory, { withFileTypes: true });
  const apps = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map(async (entry) => {
        const directory = path.join(runDirectory, entry.name);
        try {
          const result = JSON.parse(
            await readFile(path.join(directory, "result.json"), "utf8"),
          );
          await access(path.join(directory, "dist", "index.html"));
          return { id: entry.name, promptId: result.promptId, directory };
        } catch {
          return null;
        }
      }),
  );
  return apps
    .filter(Boolean)
    .sort((left, right) => left.id.localeCompare(right.id));
}

export async function createDemoServer(runDirectory) {
  const apps = await readDemoApps(runDirectory);
  if (!apps.length)
    throw new Error(`No built evaluation apps found in ${runDirectory}`);
  const appsById = new Map(apps.map((app) => [app.id, app]));

  return http.createServer(async (request, response) => {
    const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
    if (pathname === "/") {
      send(response, 200, renderDemoPage(apps), "text/html; charset=utf-8");
      return;
    }
    const match = pathname.match(/^\/apps\/([^/]+)(?:\/(.*))?$/);
    const app = match && appsById.get(decodeURIComponent(match[1]));
    if (!app) {
      send(response, 404, "Not found", "text/plain; charset=utf-8");
      return;
    }
    const requestedPath = match[2] || "index.html";
    if (!isSafeRelativePath(requestedPath)) {
      send(response, 400, "Invalid app path", "text/plain; charset=utf-8");
      return;
    }
    const file = path.join(app.directory, "dist", requestedPath);
    try {
      if (requestedPath === "index.html") {
        const index = await readFile(file, "utf8");
        send(
          response,
          200,
          rewriteAssetPaths(index, app.id),
          "text/html; charset=utf-8",
        );
      } else {
        response.writeHead(200, { "content-type": contentType(file) });
        createReadStream(file).pipe(response);
      }
    } catch {
      send(response, 404, "Not found", "text/plain; charset=utf-8");
    }
  });
}

export async function startDemo(runDirectory, port = 4173) {
  const server = await createDemoServer(runDirectory);
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolve);
  });
  const address = server.address();
  if (!address || typeof address === "string")
    throw new Error("Demo server has no port");
  console.log(`Density eval demo: http://127.0.0.1:${address.port}`);
  return server;
}

export function renderDemoPage(apps) {
  const items = apps
    .map(
      (app, index) =>
        `<button class="app-link" data-app="${escapeHtml(app.id)}" aria-pressed="${index === 0}">${escapeHtml(app.promptId)}</button>`,
    )
    .join("");
  const firstApp = encodeURIComponent(apps[0].id);
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Density eval demo</title><style>*{box-sizing:border-box}body{margin:0;font:14px system-ui;color:#e7e7e7;background:#151515}.demo{display:grid;grid-template-columns:260px minmax(0,1fr);height:100vh}aside{padding:20px 12px;background:#202020;border-right:1px solid #3a3a3a}h1{font-size:16px;margin:0 8px 6px}p{color:#aaa;line-height:1.4;margin:0 8px 18px}.app-link{display:block;width:100%;border:0;border-radius:6px;background:transparent;color:inherit;text-align:left;padding:10px 8px;margin:2px 0;font:inherit;cursor:pointer}.app-link:hover,.app-link[aria-pressed=true]{background:#3b3b3b;color:white}iframe{width:100%;height:100%;border:0;background:white}@media(max-width:700px){.demo{grid-template-columns:1fr;grid-template-rows:auto 1fr}aside{overflow:auto;white-space:nowrap;border-right:0;border-bottom:1px solid #3a3a3a}.app-link{display:inline-block;width:auto}}</style><main class="demo"><aside aria-label="Evaluation apps"><h1>Density eval demo</h1><p>${apps.length} generated apps</p>${items}</aside><iframe title="Selected evaluation app" src="/apps/${firstApp}/"></iframe></main><script>const frame=document.querySelector('iframe');document.querySelectorAll('.app-link').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.app-link').forEach(item=>item.setAttribute('aria-pressed','false'));button.setAttribute('aria-pressed','true');frame.src='/apps/'+encodeURIComponent(button.dataset.app)+'/'}))</script></html>`;
}

export function rewriteAssetPaths(index, appId) {
  return index.replaceAll(
    '="/assets/',
    `="/apps/${encodeURIComponent(appId)}/assets/`,
  );
}

function isSafeRelativePath(value) {
  return !value
    .split("/")
    .some((part) => !part || part === "." || part === "..");
}

function contentType(file) {
  return CONTENT_TYPES[path.extname(file)] ?? "application/octet-stream";
}

function send(response, status, body, type) {
  response.writeHead(status, { "content-type": type });
  response.end(body);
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
