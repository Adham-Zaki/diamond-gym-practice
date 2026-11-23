import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Runs after `next build` (see the "build" script).
 *
 * With two root layouts and no top-level layout, Next generates a generic English-only 404
 * (plus /404/ and /_not-found/ copies). Replace them with the bilingual static page so any
 * static host that serves `404.html` shows a branded, correctly-marked-up not-found page
 * (docs/adr/0012-static-404-strategy.md).
 */
const root = process.cwd();
const out = resolve(root, "out");
const source = resolve(root, "templates", "404.html");

if (!existsSync(out)) {
  console.error("postbuild: `out/` not found. Run `next build` first (output: export).");
  process.exit(1);
}
if (!existsSync(source)) {
  console.error("postbuild: `templates/404.html` is missing.");
  process.exit(1);
}

rmSync(resolve(out, "404"), { recursive: true, force: true });
rmSync(resolve(out, "_not-found"), { recursive: true, force: true });
const notFound = readFileSync(source, "utf8");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const prefixedNotFound = basePath
  ? notFound.replaceAll('href="/ar/"', `href="${basePath}/ar/"`).replaceAll('href="/"', `href="${basePath}/"`)
  : notFound;
writeFileSync(resolve(out, "404.html"), prefixedNotFound);

console.log("postbuild: installed templates/404.html as out/404.html");
