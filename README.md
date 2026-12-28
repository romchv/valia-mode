# Valia & Modestas: wedding website

Next.js 16 (App Router) + Tailwind CSS v4 + Supabase. Built from the "Lemon Grove" design.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Languages

English, Spanish and Lithuanian, at `/en`, `/es` and `/lt`.

- `/` redirects to the saved language (cookie `NEXT_LOCALE`), otherwise the browser's language, otherwise English (`src/proxy.ts`).
- On the first visit a pop-up asks for the language (`src/components/LanguagePopup.tsx`). Once a language is chosen it doesn't show again (cookie `lang_chosen`).
- The header has a language menu (`src/components/LanguageSwitcher.tsx`).
- All text lives in `src/i18n/dictionaries/{en,es,lt}.ts`. TypeScript reports any key missing from a translation. `**bold**` marks bold words.
- Facts that are the same in every language (venue, IBANs, playlist link, wedding time) are in `src/lib/content.ts`.
- Italiana (heading font) has no Lithuanian letters, so Lithuanian headings use Bellefair. Names, logo and numbers stay in Italiana in every language (`font-names`).

## Link preview

When the link is shared (WhatsApp, Messenger, email…), the preview shows an image made from the hero section, in the page's language (`src/app/[lang]/opengraph-image.tsx`, built once at build time). It uses the fonts in `src/assets/fonts`. On Vercel the image links use the production domain automatically; elsewhere set `SITE_URL`.

## RSVP and Supabase

The RSVP form (design option A) posts to a server action (`src/app/[lang]/actions.ts`) that inserts a row into `public.rsvps`.

1. Create a Supabase project.
2. Run `supabase/migrations/0001_rsvps.sql` in the SQL editor.
3. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (Project Settings → API keys → secret key). Set the same two variables on the host (e.g. Vercel).

The table has Row Level Security on with no policies, so the public key can't read or write it. Only the server, with the secret key, inserts. Read the answers in the Supabase table editor.

Use the URL that ends in `.supabase.co`, without `/rest/v1/`: the library adds that itself.

Until the variables are set, `npm run dev` prints each RSVP in the terminal instead of saving it. A production build shows the visitor an error, so nothing is lost silently.

### Keeping Supabase awake

Free Supabase projects pause after a week without activity. A Vercel Schedule named `keep-alive` (`vercel.json`) calls `/api/keep-alive` with GET every day around 09:00 UTC, which counts the RSVPs. Set `CRON_SECRET` (any long random string) on Vercel: Vercel sends it with the call, and the route refuses requests without it. Runs show under Observability → Schedules. Keep the schedule's name: renaming it deletes its history.

## Admin page

`/admin` lists the RSVPs: totals, a filter by reply, a delete button per answer, and a CSV download (`/admin/rsvps.csv`) for Excel or Google Sheets. It's English only and hidden from search engines.

It's protected by one shared password: set `ADMIN_PASSWORD` in `.env.local` and on the host. Signing in keeps you signed in for 30 days on that browser; changing the password signs everyone out.

## Structure

```
src/app/[lang]/        layout (fonts, metadata), page, RSVP server action
src/app/admin/         admin page, sign-in, delete, CSV download
src/components/        nav, mobile menu, language pop-up and switcher
src/components/sections/  one file per page section, in page order
src/i18n/              locales, translation files
src/assets/            photos and lemon illustrations
supabase/migrations/   database schema
```
