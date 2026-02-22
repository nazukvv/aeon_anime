# АЕОН аніме

Веб-сайт для перегляду аніме для української аудиторії.  
Інтерфейс повністю українською, modern dark UI, mobile-first верстка.

## Технології

- Next.js 16 (App Router, TypeScript strict)
- Tailwind CSS + shadcn/ui
- Prisma ORM + PostgreSQL
- NextAuth.js (Google + email/пароль)
- AniList GraphQL API
- Plyr (кастомний плеєр)
- Zustand (глобальний стан плеєра)
- Lucide React

## Основні сторінки

- `/` — головна з hero та каруселями
- `/catalog` — каталог з пошуком/фільтрами/пагінацією
- `/anime/[id]` — детальна сторінка аніме + SEO metadata
- `/watch/[animeId]/[episode]` — сторінка перегляду з вибором озвучення
- `/auth` — вхід/реєстрація
- `/profile` — профіль користувача та списки
- `/favorites` — обране

## Локалізація

Усі ключові тексти зберігаються в `src/locales/uk.json`.

## Запуск локально

1. Скопіюйте `.env.example` у `.env`:

```bash
cp .env.example .env
```

2. Заповніть змінні середовища:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

3. Встановіть залежності (якщо потрібно):

```bash
npm install
```

4. Згенеруйте Prisma Client і застосуйте схему:

```bash
npm run prisma:generate
npm run db:push
```

5. Запустіть dev-сервер:

```bash
npm run dev
```

## Перевірка якості

```bash
npm run lint
npm run build
```

## Скриншоти (placeholder)

![Головна](https://via.placeholder.com/1200x630/09090b/fafafa?text=AEON+Home)
![Каталог](https://via.placeholder.com/1200x630/09090b/fafafa?text=AEON+Catalog)
![Перегляд](https://via.placeholder.com/1200x630/09090b/fafafa?text=AEON+Watch)
