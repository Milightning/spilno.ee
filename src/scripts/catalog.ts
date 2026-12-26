// Book catalogue: loads the library's public Google Sheet (CSV export) in the
// browser, groups copies of the same book and offers search + shelf filter.
import { content, links, type Lang } from '../i18n/content';
import coversByIsbn from '../data/covers.json';

interface Book {
  title: string;
  author: string;
  shelves: Map<string, number>;
  total: number;
  haystack: string;
  langRank: number;
  sortTitle: string;
  cover?: number;
  coverRank?: number;
}

const covers: Record<string, number> = coversByIsbn;
const PAGE = 60;
const HOME_SHELF = 'Maneeži';
// Catalogue order: these languages first, then all the others together.
const LANG_ORDER = [/^укр/, /^англ/, /^ест/];
const SPINES = ['#ffd100', '#dceafb', '#fde1d8', '#dcefdc', '#fff1b3', '#f2785c', '#5fa36a', '#9cc3f0'];

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[’'ʼ`"«»„“”.,:;!?()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const clean = (s = '') => s.replace(/\s+/g, ' ').trim();

function langRank(language: string) {
  const i = LANG_ORDER.findIndex((re) => re.test(language.toLowerCase()));
  return i === -1 ? LANG_ORDER.length : i;
}

export function buildBooks(rows: string[][]): Book[] {
  const header = rows[0]?.map((h) => h.trim().toLowerCase()) ?? [];
  const col = (re: RegExp, fallback: number) => {
    const i = header.findIndex((h) => re.test(h));
    return i === -1 ? fallback : i;
  };
  const iTitle = col(/назва|title/, 0);
  const iAuthor = col(/автор|author/, 1);
  const iShelf = col(/полич|shelf|location/, 3);
  const iLang = col(/мова|language/, 5);
  const iIsbn = col(/isbn/, 4);

  const byKey = new Map<string, Book>();
  for (const r of rows.slice(1)) {
    const title = clean(r[iTitle]);
    if (!title) continue;
    const author = clean(r[iAuthor]);
    const shelf = clean(r[iShelf]);
    const rank = langRank(clean(r[iLang]));
    const key = normalize(title) + '|' + normalize(author);
    let book = byKey.get(key);
    if (!book) {
      book = { title, author, shelves: new Map(), total: 0, haystack: normalize(`${title} ${author}`), langRank: rank, sortTitle: normalize(title) };
      byKey.set(key, book);
    }
    book.total++;
    book.langRank = Math.min(book.langRank, rank);
    const cover = covers[(r[iIsbn] ?? '').replace(/[^0-9X]/gi, '')];
    // Keep the cover of the edition whose language decides the card's place.
    if (cover && rank < (book.coverRank ?? Infinity)) Object.assign(book, { cover, coverRank: rank });
    if (shelf) book.shelves.set(shelf, (book.shelves.get(shelf) ?? 0) + 1);
  }
  for (const b of byKey.values()) if (b.coverRank !== b.langRank) b.cover = undefined;
  const collator = new Intl.Collator('uk', { numeric: true });
  return [...byKey.values()].sort(
    (a, b) => a.langRank - b.langRank || collator.compare(a.sortTitle, b.sortTitle),
  );
}

function spineColor(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return SPINES[h % SPINES.length];
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

export function initCatalog(root: HTMLElement) {
  const lang = (root.dataset.lang as Lang) || 'uk';
  const t = content[lang].books;
  const input = root.querySelector<HTMLInputElement>('input[name="q"]')!;
  const select = root.querySelector<HTMLSelectElement>('select[name="loc"]')!;
  const status = root.querySelector<HTMLElement>('.catalog-status')!;
  const list = root.querySelector<HTMLUListElement>('.book-list')!;
  const moreWrap = root.querySelector<HTMLElement>('.catalog-more')!;
  const moreBtn = moreWrap.querySelector('button')!;
  const form = root.querySelector('form')!;

  const params = new URLSearchParams(location.search);
  input.value = params.get('q') ?? '';
  let books: Book[] = [];
  let results: Book[] = [];
  let shown = 0;

  function renderBook(b: Book) {
    const li = el('li', 'book');
    const spine = el('div', 'book-spine', b.title.replace(/^[^\p{L}\p{N}]+/u, '').charAt(0).toUpperCase());
    spine.style.background = spineColor(b.title);
    spine.setAttribute('aria-hidden', 'true');
    const body = el('div');
    body.append(el('h3', '', b.title), el('p', 'author', b.author || t.unknownAuthor));
    // One shelf is always visible (ours first); the others open with "more".
    const shelves = [...b.shelves].sort(
      ([x], [y]) => Number(y.includes(HOME_SHELF)) - Number(x.includes(HOME_SHELF)),
    );
    const where = el('div', 'where');
    const renderShelves = (open: boolean) => {
      where.replaceChildren(
        ...(open ? shelves : shelves.slice(0, 1)).map(([shelf, n]) =>
          el('span', shelf.includes(HOME_SHELF) ? 'chip home' : 'chip', open && n > 1 ? `${shelf} × ${n}` : shelf),
        ),
      );
      if (shelves.length > 1) {
        const toggle = el('button', 'chip chip-toggle', open ? t.lessShelves : t.moreShelves(shelves.length - 1));
        toggle.type = 'button';
        toggle.setAttribute('aria-expanded', String(open));
        toggle.addEventListener('click', () => {
          renderShelves(!open);
          where.querySelector<HTMLButtonElement>('.chip-toggle')?.focus();
        });
        where.append(toggle);
      }
      if (b.total > 1) where.append(el('span', 'chip', t.copies(b.total)));
    };
    renderShelves(false);
    body.append(where);
    if (b.cover) {
      const img = el('img', 'book-cover');
      img.loading = 'lazy';
      img.alt = '';
      img.onerror = () => {
        img.replaceWith(spine);
        li.classList.remove('has-cover');
      };
      img.src = `https://covers.openlibrary.org/b/id/${b.cover}-M.jpg`;
      li.classList.add('has-cover');
      li.append(img, body);
    } else li.append(spine, body);
    return li;
  }

  function renderMore() {
    const next = results.slice(shown, shown + PAGE);
    list.append(...next.map(renderBook));
    shown += next.length;
    moreWrap.hidden = shown >= results.length;
    status.textContent = t.found(shown, results.length);
  }

  function apply() {
    const terms = normalize(input.value).split(' ').filter(Boolean);
    const loc = select.value;
    results = books.filter(
      (b) => (!loc || b.shelves.has(loc)) && terms.every((term) => b.haystack.includes(term)),
    );
    list.replaceChildren();
    shown = 0;
    if (!results.length) {
      list.append(Object.assign(el('li', 'catalog-empty', t.none), { style: 'grid-column:1/-1' }));
      moreWrap.hidden = true;
      status.textContent = t.found(0, 0);
    } else renderMore();

    const url = new URL(location.href);
    input.value.trim() ? url.searchParams.set('q', input.value.trim()) : url.searchParams.delete('q');
    loc ? url.searchParams.set('loc', loc) : url.searchParams.delete('loc');
    history.replaceState(null, '', url);
  }

  let timer: number | undefined;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = window.setTimeout(apply, 180);
  });
  select.addEventListener('change', apply);
  form.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
  moreBtn.addEventListener('click', renderMore);

  status.textContent = t.loading;
  fetch(links.booksCsv)
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.text();
    })
    .then((text) => {
      books = buildBooks(parseCsv(text));
      const counts = new Map<string, number>();
      for (const b of books) for (const [s, n] of b.shelves) counts.set(s, (counts.get(s) ?? 0) + n);
      const shelves = [...counts.entries()].sort((a, b) => b[1] - a[1]);
      for (const [s, n] of shelves) select.append(new Option(`${s} (${n})`, s));
      select.value = params.get('loc') ?? '';
      select.disabled = false;
      apply();
    })
    .catch(() => {
      list.replaceChildren();
      status.textContent = '';
      const li = el('li', 'catalog-empty', t.error + ' ');
      li.style.gridColumn = '1/-1';
      const a = el('a', '', t.errorLink);
      a.href = links.booksSheet;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.append(a, '.');
      list.append(li);
    });
}
