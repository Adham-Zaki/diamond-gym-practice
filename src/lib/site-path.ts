/** Optional URL prefix for static hosts that publish the site below the domain root. */
export const siteBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export function withBasePath(path: string): string {
  if (!siteBasePath || !path.startsWith("/") || path.startsWith("//")) return path;
  return `${siteBasePath}${path}`;
}