const GENRE_UK: Record<string, string> = {
  Action: "Бойовик",
  Adventure: "Пригоди",
  Comedy: "Комедія",
  Drama: "Драма",
  Ecchi: "Етті",
  Fantasy: "Фентезі",
  Horror: "Жахи",
  "Mahou Shoujo": "Махо-сьодзьо",
  Mecha: "Меха",
  Music: "Музика",
  Mystery: "Містерія",
  Psychological: "Психологічне",
  Romance: "Романтика",
  "Sci-Fi": "Наукова фантастика",
  "Slice of Life": "Повсякденність",
  Sports: "Спорт",
  Supernatural: "Надприродне",
  Thriller: "Трилер"
};

export function genreToUk(genre: string): string {
  return GENRE_UK[genre] ?? genre;
}
