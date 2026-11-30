import { describe, expect, it } from "vitest";
import { mergeTrendingItems, uploadedHomeItems, type HomeRailItem } from "@/lib/home-trending";
import { toTitle, type LuoTitle } from "@/lib/luo";
import type { CatalogItem } from "@/lib/moviebox";

const luoTitle: LuoTitle = {
  id: "uploaded-luo-1",
  title: "Luo Trending Movie",
  language: "luo",
  kind: "movie",
  description: null,
  poster_url: "https://example.com/luo.jpg",
  backdrop_url: null,
  video_url: "https://example.com/luo.mp4",
  vj: null,
  genre: "Drama",
  year: 2026,
  published: true,
  latest: false,
  trending: true,
  created_at: "2026-11-30T00:00:00.000Z",
};

const catalogItem: CatalogItem = {
  id: "catalog-1",
  title: "Catalog Trending Movie",
  type: "movie",
  year: "2026",
  poster: "https://example.com/catalog.jpg",
  backdrop: null,
  rating: "8.1",
  genre: "Action",
};

describe("Home Trending uploads", () => {
  it("places a marked Luo upload among catalog titles with its own watch link", () => {
    const uploads = uploadedHomeItems([luoTitle]);
    const merged = mergeTrendingItems(uploads, [catalogItem]);
    expect(merged).toHaveLength(2);
    expect(merged[0]).toMatchObject({ id: "uploaded-luo-1", to: "/luo/$id", tag: { label: "LUO" } });
    expect(merged[1]?.id).toBe("catalog-1");
  });

  it("keeps unpublished and unmarked uploads out of Trending", () => {
    expect(uploadedHomeItems([
      { ...luoTitle, published: false },
      { ...luoTitle, id: "unmarked", trending: false },
    ])).toEqual([]);
  });

  it("does not confuse an uploaded ID with the same numeric catalog ID", () => {
    const upload: HomeRailItem = { ...catalogItem, id: "42", to: "/luo/$id" };
    const merged = mergeTrendingItems([upload], [{ ...catalogItem, id: "42" }]);
    expect(merged.map((item) => item.to ?? "/watch/$id")).toEqual(["/luo/$id", "/watch/$id"]);
  });

  it("keeps existing Latest-marked records in Trending until Trending is explicitly changed", () => {
    expect(toTitle({ id: "legacy", title: "Legacy", latest: true }).trending).toBe(true);
    expect(toTitle({ id: "latest-only", title: "Latest only", latest: true, trending: false }).trending).toBe(false);
    expect(toTitle({ id: "legacy-flag", title: "Legacy flag", is_trending: true }).trending).toBe(true);
  });
});
