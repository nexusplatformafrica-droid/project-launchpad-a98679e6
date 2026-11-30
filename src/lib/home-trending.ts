import type { CatalogItem } from "./moviebox";
import { LANG_LABEL, type LuoLanguage, type LuoTitle } from "./luo";

const UPLOAD_ROUTES = {
  luo: "/luo/$id",
  luganda: "/luganda/$id",
  teso: "/teso/$id",
} as const;

export type HomeRailItem = CatalogItem & {
  /** Uploaded titles open their own watch page instead of the MovieBox watch page. */
  to?: (typeof UPLOAD_ROUTES)[LuoLanguage];
  tag?: { label: string; className?: string };
};

/** Convert published, admin-marked uploads into cards for the mixed home rail. */
export function uploadedHomeItems(titles: LuoTitle[]): HomeRailItem[] {
  return titles.flatMap((title) => {
    if (!title.published || !title.trending || !(title.language in UPLOAD_ROUTES)) return [];
    const language = title.language as LuoLanguage;
    return [{
      id: title.id,
      title: title.title,
      type: title.kind === "series" ? "series" : "movie",
      year: title.year ? String(title.year) : null,
      poster: title.poster_url,
      backdrop: title.backdrop_url ?? title.poster_url,
      rating: null,
      genre: title.genre,
      to: UPLOAD_ROUTES[language],
      tag: { label: LANG_LABEL[language] },
    }];
  });
}

/** Put marked uploads among the catalog's Trending titles without ID collisions. */
export function mergeTrendingItems(
  uploads: HomeRailItem[],
  catalog: CatalogItem[],
  limit = 36,
): HomeRailItem[] {
  const seen = new Set<string>();
  const merged: HomeRailItem[] = [];
  for (const item of [...uploads, ...catalog]) {
    const key = `${item.to ?? "/watch/$id"}:${item.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
    if (merged.length >= limit) break;
  }
  return merged;
}
