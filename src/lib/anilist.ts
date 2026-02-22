import { GraphQLClient, gql } from "graphql-request";
import { AnimeDetailResponse, AnimePageResponse } from "@/types/anime";
import { locale } from "@/lib/i18n";

const client = new GraphQLClient("https://graphql.anilist.co");

const MEDIA_FRAGMENT = gql`
  fragment MediaFields on Media {
    id
    title {
      romaji
      english
      native
    }
    description(asHtml: false)
    coverImage {
      extraLarge
      large
      color
    }
    bannerImage
    averageScore
    genres
    episodes
    seasonYear
    status
    format
    popularity
    studios {
      nodes {
        name
      }
    }
  }
`;

const LIST_QUERY = gql`
  ${MEDIA_FRAGMENT}
  query MediaList(
    $page: Int
    $perPage: Int
    $search: String
    $genre: String
    $seasonYear: Int
    $status: MediaStatus
    $format: MediaFormat
    $sort: [MediaSort]
    $isAdult: Boolean
  ) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        total
        currentPage
        lastPage
        hasNextPage
      }
      media(
        type: ANIME
        isAdult: $isAdult
        search: $search
        genre: $genre
        seasonYear: $seasonYear
        status: $status
        format: $format
        sort: $sort
      ) {
        ...MediaFields
      }
    }
  }
`;

const DETAIL_QUERY = gql`
  ${MEDIA_FRAGMENT}
  query MediaById($id: Int) {
    Media(id: $id, type: ANIME) {
      ...MediaFields
    }
  }
`;

export async function getTrendingAnime(page = 1, perPage = 12) {
  return client.request<AnimePageResponse>(LIST_QUERY, {
    page,
    perPage,
    sort: ["TRENDING_DESC", "POPULARITY_DESC"],
    isAdult: false,
  });
}

export async function getSeasonAnime(page = 1, perPage = 12) {
  const year = new Date().getFullYear();
  return client.request<AnimePageResponse>(LIST_QUERY, {
    page,
    perPage,
    seasonYear: year,
    sort: ["START_DATE_DESC"],
    isAdult: false,
  });
}

export async function getRecentlyUpdatedAnime(page = 1, perPage = 12) {
  return client.request<AnimePageResponse>(LIST_QUERY, {
    page,
    perPage,
    sort: ["UPDATED_AT_DESC"],
    isAdult: false,
  });
}

export async function getCatalogAnime(params: {
  page?: number;
  perPage?: number;
  search?: string;
  genre?: string;
  year?: number;
  status?: string;
  format?: string;
  sort?: string[];
}) {
  return client.request<AnimePageResponse>(LIST_QUERY, {
    page: params.page ?? 1,
    perPage: params.perPage ?? 24,
    search: params.search || undefined,
    genre: params.genre || undefined,
    seasonYear: params.year || undefined,
    status: params.status || undefined,
    format: params.format || undefined,
    sort: params.sort?.length ? params.sort : ["POPULARITY_DESC"],
    isAdult: false,
  });
}

export async function getAnimeById(id: number) {
  return client.request<AnimeDetailResponse>(DETAIL_QUERY, { id });
}

export function sanitizeDescription(input: string | null | undefined): string {
  if (!input) return locale.common.noDescription;
  return input
    .replace(/<br\s*\/?>/gim, "\n")
    .replace(/<[^>]*>/g, "")
    .trim();
}
