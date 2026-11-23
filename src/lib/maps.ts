/**
 * Maps helpers. Nothing here invents a location: the embed URL is derived mechanically from the
 * owner-supplied Google Maps link by reusing that link's own `query` value.
 */

/** The `query` value of a supplied Google Maps search URL, or `null` if it has none. */
export function getMapsQuery(mapsUrl: string): string | null {
  try {
    const query = new URL(mapsUrl).searchParams.get("query");
    return query && query.trim() !== "" ? query : null;
  } catch {
    return null;
  }
}

/**
 * Embeddable map URL (Google's keyless `output=embed` form) built from the supplied link's own
 * query, so the embed shows exactly the place the link opens. `null` when the link carries no
 * query (then only the link is offered).
 */
export function getEmbedUrl(mapsUrl: string): string | null {
  const query = getMapsQuery(mapsUrl);
  return query ? `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed` : null;
}
