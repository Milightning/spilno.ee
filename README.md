# spilno.ee

Website of Spilno Library (Спільна бібліотека), Tallinn. Built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- All copy (Ukrainian + English) lives in `src/i18n/content.ts`.
- The book catalogue (`/books/`) loads the public Google Sheet in the browser, so editing the sheet updates the site.
- Book covers come from Open Library. After adding books to the sheet, run `npm run covers` to look up new ones.
- Pushing to `master` builds the site with GitHub Actions and publishes `dist/` to the `deploy` branch, which Hostinger serves.
