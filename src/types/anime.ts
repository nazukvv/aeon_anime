export type AnimeSeason = "WINTER" | "SPRING" | "SUMMER" | "FALL";

export type AnimeStatus = "FINISHED" | "RELEASING" | "NOT_YET_RELEASED" | "CANCELLED" | "HIATUS";

export type AnimeFormat = "TV" | "OVA" | "MOVIE" | "ONA" | "SPECIAL" | "MUSIC";

export interface AnimeTitle {
  romaji?: string | null;
  english?: string | null;
  native?: string | null;
}

export interface AnimeMedia {
  id: number;
  title: AnimeTitle;
  description?: string | null;
  coverImage?: { extraLarge?: string | null; large?: string | null; color?: string | null } | null;
  bannerImage?: string | null;
  averageScore?: number | null;
  genres?: string[] | null;
  episodes?: number | null;
  seasonYear?: number | null;
  status?: AnimeStatus | null;
  format?: AnimeFormat | null;
  popularity?: number | null;
  studios?: { nodes: Array<{ name: string }> } | null;
}

export interface AnimePageResponse {
  Page: {
    pageInfo: {
      total: number;
      currentPage: number;
      lastPage: number;
      hasNextPage: boolean;
    };
    media: AnimeMedia[];
  };
}

export interface AnimeDetailResponse {
  Media: AnimeMedia;
}
