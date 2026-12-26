// Finds which books in the library's Google Sheet have a cover on Open Library
// and saves ISBN -> cover id to src/data/covers.json. Images are not downloaded.
// Run after adding books: npm run covers
import { writeFileSync } from 'node:fs';

const SHEET =
  'https://docs.google.com/spreadsheets/d/1QQnGNLoHnaQHfNZoRrpv6Ls2zq8RuGaOiR7MuagWsUk/export?format=csv';
const BATCH = 100;
// ISBNs in the sheet that belong to a different book, so the cover would be wrong.
const WRONG = new Set(['9781234567897', '9781565812314', '9789668816963']);
// Open Library has only a placeholder or a title page for these.
const NO_COVER = new Set([
  '9780007455003', // Infamous
  '9780749707231', // The little prince
  '9785389001633', // Асфальт
  '9785948493510', // Приключения Робинзона Крузо
  '9786176797531', // Дівчина онлайн у турне
  '9786178012229', // Тільки нікому про це не кажи
  '9786178257255', // Метелики на шпильках. Бʼє восьма. Повнол
]);

const csv = await (await fetch(SHEET)).text();
const isbns = [...new Set(csv.match(/\b97[89]\d{10}\b/g) ?? [])].filter((i) => !WRONG.has(i) && !NO_COVER.has(i));
const batches = [];
for (let i = 0; i < isbns.length; i += BATCH) batches.push(isbns.slice(i, i + BATCH));

const covers = {};
let next = 0;
async function worker() {
  while (next < batches.length) {
    const batch = batches[next++];
    const url = `https://openlibrary.org/api/books?format=json&jscmd=data&bibkeys=${batch.map((i) => `ISBN:${i}`).join(',')}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'spilno.ee library catalogue (https://spilno.ee)' },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`Open Library answered ${res.status}`);
    for (const [key, book] of Object.entries(await res.json())) {
      const id = book.cover?.medium?.match(/\/id\/(\d+)-/)?.[1];
      if (id) covers[key.slice(5)] = Number(id);
    }
  }
}
await Promise.all([worker(), worker(), worker()]);

const sorted = Object.fromEntries(Object.entries(covers).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(new URL('../src/data/covers.json', import.meta.url), JSON.stringify(sorted, null, 1) + '\n');
console.log(`${isbns.length} ISBNs checked, ${Object.keys(sorted).length} covers found`);
