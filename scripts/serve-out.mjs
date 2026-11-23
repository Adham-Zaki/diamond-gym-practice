import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

/**
 * Minimal static server for the exported site (`out/`), used for local preview and the
 * Playwright tests. `next start` does not serve `output: "export"` builds. Behaves like a typical
 * static host: directory index, `/ar` -> `/ar/` redirect, and 404.html with a 404 status.
 * Usage: node scripts/serve-out.mjs   (PORT env var, default 4173)
 */
const OUT = resolve(process.cwd(), "out");
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

if (!existsSync(OUT)) {
  console.error("serve-out: `out/` not found. Run `pnpm build` first.");
  process.exit(1);
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = decodeURIComponent(url.pathname);
  let file = join(OUT, normalize(pathname));
  if (!file.startsWith(OUT)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith("/")) {
      res.writeHead(308, { location: `${pathname}/${url.search}` }).end();
      return;
    }
    file = join(file, "index.html");
  }
  if (!existsSync(file)) {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    createReadStream(join(OUT, "404.html")).pipe(res);
    return;
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`serve-out: http://localhost:${PORT}`));
