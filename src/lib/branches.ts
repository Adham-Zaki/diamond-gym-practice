import type { Branch, Location, Site } from "@/content/schemas";
import type { Locale } from "@/lib/i18n/config";
import { getEmbedUrl } from "./maps";

export interface BranchCardData {
  /** `branch` when the owner has confirmed the branch↔location pairing, else `location`. */
  kind: "branch" | "location";
  id: string;
  /** Branch name (confirmed pairing) or null for a neutral, unassigned location. */
  name: string | null;
  /** 1-based number used for neutral "Location n" labels. */
  number: number;
  address: string;
  /** True when the Arabic page is showing the English address (no Arabic address supplied). */
  addressIsFallback: boolean;
  plusCode: string;
  mapsUrl: string;
  embedUrl: string | null;
  phone: string | null;
  hours: Branch["openingHours"];
}

export interface BranchesView {
  cards: BranchCardData[];
  /** Names of branches whose location is not yet confirmed (drives the visible pending note). */
  unmappedBranchNames: string[];
  /** True when at least one supplied location is shown without a branch name. */
  hasNeutralLocations: boolean;
}

function toCard(
  location: Location,
  locale: Locale,
  number: number,
  branch: Branch | null,
): BranchCardData {
  const arabic = locale === "ar" ? location.address.ar : null;
  return {
    kind: branch ? "branch" : "location",
    id: branch ? branch.id : location.id,
    name: branch ? branch.name[locale] || branch.name.en : null,
    number,
    address: arabic ?? location.address.en,
    addressIsFallback: locale === "ar" && !arabic,
    plusCode: location.plusCode,
    mapsUrl: location.mapsUrl,
    embedUrl: getEmbedUrl(location.mapsUrl),
    phone: branch?.phone ?? null,
    hours: branch?.openingHours ?? null,
  };
}

/**
 * What the Contact section shows. A branch gets its own named card ONLY when its `locationId`
 * is set (owner-confirmed). Locations not assigned to any branch are shown neutrally as
 * "Location n", so an unconfirmed pairing is never presented as fact.
 */
export function getBranchesView(site: Site, locale: Locale): BranchesView {
  const cards: BranchCardData[] = [];
  const assigned = new Set<string>();

  site.branches.forEach((branch) => {
    const location = site.locations.find((l) => l.id === branch.locationId);
    if (!location) return;
    assigned.add(location.id);
    cards.push(toCard(location, locale, site.locations.indexOf(location) + 1, branch));
  });

  site.locations.forEach((location, index) => {
    if (!assigned.has(location.id)) cards.push(toCard(location, locale, index + 1, null));
  });

  const unmappedBranchNames = site.branches
    .filter((b) => !b.locationId)
    .map((b) => b.name[locale] || b.name.en);

  return {
    cards,
    unmappedBranchNames,
    hasNeutralLocations: cards.some((c) => c.kind === "location"),
  };
}

/** Branch display name by id (used by pricing and forms). */
export function getBranchName(site: Site, branchId: string, locale: Locale): string {
  const branch = site.branches.find((b) => b.id === branchId);
  return branch ? branch.name[locale] || branch.name.en : branchId;
}
