import { AnimeMedia } from "@/types/anime";
import { locale } from "@/lib/i18n";
import { getUkTitle } from "@/lib/title-map";

export function getAnimeTitle(media: AnimeMedia): string {
  return getUkTitle(media.id) || media.title.english || media.title.romaji || media.title.native || locale.common.noTitle;
}

export function getAnimeOriginalTitle(media: AnimeMedia): string {
  return media.title.native || media.title.romaji || media.title.english || "";
}

export function getScore(score?: number | null): string {
  if (!score) return "N/A";
  return (score / 10).toFixed(1);
}

export function statusToUk(status?: string | null): string {
  switch (status) {
    case "RELEASING":
      return "Онґоінґ";
    case "FINISHED":
      return "Завершено";
    case "NOT_YET_RELEASED":
      return "Анонс";
    case "CANCELLED":
      return "Скасовано";
    case "HIATUS":
      return "Пауза";
    default:
      return "Невідомо";
  }
}

export function formatToUk(format?: string | null): string {
  switch (format) {
    case "TV":
      return "TV";
    case "MOVIE":
      return "Фільм";
    case "OVA":
      return "OVA";
    case "ONA":
      return "ONA";
    case "SPECIAL":
      return "Спецвипуск";
    default:
      return "Інше";
  }
}
