# lukaspop.com

Personal website built with Next.js, React and Tailwind CSS.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

- `src/lib/routes.ts` – all addresses in both languages
- `src/i18n/cs.json`, `en.json` – texts, `cases.ts` – longer texts of the project pages
- `src/views` – pages, shared by both languages
- `src/components` – parts of the pages by area: `layout` (on every page), `home`, `about`, `projects`, `secrets`
- `src/lib/site.ts` – light, accent color and other things the visitor can play with
- `src/fonts` – Outfit and Poppins, saved here so the build does not download them
- `src/proxy.ts` – keeps the language the visitor picked

Imports go one way: `app` → `views` → `components` → `i18n` and `lib`. `lib` holds no texts and no components. Client components (`"use client"`) get their texts as props, so both dictionaries stay on the server.

To add a project page, add its slug to `caseSlugs` in `routes.ts` and its text to `cases.ts`.

A push to `main` deploys the site.
