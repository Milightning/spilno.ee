// All site copy in one place. Ukrainian is the default language (served at /),
// English lives under /en/.

export type Lang = 'uk' | 'en';

export const links = {
  donate:
    'https://donationbox.ee/donation?campaign_title=Support+Ukrainian+Library+Spilno&db=ukrainian-library-spilno&detail=Annetus&iban=EE867700771007987633&payee=MTU+Spilno+Library',
  telegram: 'https://t.me/+mnu-vkRsXl9iZDMy',
  facebook: 'https://www.facebook.com/spilnoee',
  instagram: 'https://www.instagram.com/spilno_ee/',
  email: 'spilno.ee@gmail.com',
  phone: '+372 5913 3929',
  address: 'Maneeži 3 – 214, Tallinn',
  map: 'https://www.google.com/maps/search/?api=1&query=Spilno+Library+Maneeži+3+Tallinn',
  booksSheet:
    'https://docs.google.com/spreadsheets/d/1QQnGNLoHnaQHfNZoRrpv6Ls2zq8RuGaOiR7MuagWsUk/edit?usp=sharing',
  booksCsv:
    'https://docs.google.com/spreadsheets/d/1QQnGNLoHnaQHfNZoRrpv6Ls2zq8RuGaOiR7MuagWsUk/export?format=csv',
};

const documents = [
  { uk: 'Статут громадської організації «Спільна бібліотека»', en: 'MITTETULUNDUSÜHINGU SPILNO LIBRARY PÕHIKIRI', href: 'https://drive.google.com/file/d/17kUxmQinm4kBDOH09z0maC8_bJ6YsGi3/view' },
  { uk: 'Етичний кодекс громадської організації «Спільна бібліотека»', en: 'MTÜ SPILNO RAAMATUKOGU EETIKAKOODEKS', href: 'https://drive.google.com/file/d/1_ZWnJU_a6rOGOECOnxP_V1W2yMbq5cSc/view' },
  { uk: 'Фінансовий звіт 2025', en: 'MAJANDUSAASTA ARUANNE 2025', href: 'https://drive.google.com/file/d/1pNPxTjf2NzIJRc0XmzSV-ahFa_MSGx8E/view?usp=sharing' },
  { uk: 'Фінансовий звіт 2024', en: 'MAJANDUSAASTA ARUANNE 2024', href: 'https://drive.google.com/file/d/1YaVzkYXcZgt5Tehg3GCWvJAqx22z83Sg/view' },
  { uk: 'Фінансовий звіт 2023', en: 'MAJANDUSAASTA ARUANNE 2023', href: 'https://drive.google.com/file/d/18QVYIdQXzBSNPHSd_AEaNX7lV8U_6UL9/view?usp=sharing' },
  { uk: 'Фінансовий звіт 2022', en: 'MAJANDUSAASTA ARUANNE 2022', href: 'https://drive.google.com/file/d/1lPr3h6L7ze5NHDWFvx90W8IpwJPRHlJb/view' },
];

export const content = {
  uk: {
    htmlLang: 'uk',
    otherLang: { label: 'EN', name: 'English' },
    siteName: 'Спільна бібліотека',
    meta: {
      title: 'Спільна бібліотека — українські книжки в Таллінні',
      description:
        'Спільна бібліотека — простір для дітей і дорослих у Таллінні. Книжки українською, настільні ігри для дітей, книжковий клуб і події. Приєднуйтесь!',
    },
    nav: { books: 'Книжки', events: 'Заходи', about: 'Про нас', support: 'Підтримати', contacts: 'Контакти', menu: 'Меню' },
    hero: {
      kicker: 'Українська бібліотека в Таллінні',
      title: 'Книжки рідною мовою — і місце, де на тебе чекають',
      text: 'Понад 5800 книжок для дітей і дорослих, ігри, клуби та теплі зустрічі. Просто приходьте — записуватися не потрібно.',
      ctaBooks: 'Знайти книжку',
      ctaEvents: 'Наші заходи',
    },
    stats: [
      { value: '5800+', label: 'книжок у колекції' },
      { value: '4200+', label: 'українською мовою' },
      { value: '600', label: 'родин-читачів' },
      { value: '11', label: 'книжкових полиць по Естонії' },
    ],
    about: {
      title: 'Наша історія',
      lead: 'Ми прагнемо, щоб кожна дитина в Естонії мала доступ до книжок рідною мовою, могла знайти друзів і вільно проявляти себе.',
      timeline: [
        { date: 'Березень 2022', text: 'Невелика полиця української літератури в Національній бібліотеці Естонії.' },
        { date: 'Серпень 2022', text: 'Власне приміщення в Põhjala tehas. Колекція росте завдяки читачам, Фонду інтеграції та Міністерству культури Естонії.' },
        { date: 'Квітень 2024', text: 'Переїзд на Maneeži 3–214 — тепер ми тут.' },
        { date: 'Сьогодні', text: 'Понад 5800 книжок, понад 4200 з них — українською. Нас відвідали 600 родин.' },
      ],
    },
    events: {
      title: 'Заходи',
      lead: 'Регулярні зустрічі для дітей і дорослих. Анонси, дати й реєстрація — у нашому Telegram-каналі.',
      more: 'Детальніше про заходи',
      register: 'Зареєструватися в Telegram',
      whoLabel: 'Для кого',
      whenLabel: 'Коли',
      whereLabel: 'Де',
      bringLabel: 'Що взяти з собою',
      pageTitle: 'Заходи Спільної бібліотеки',
      pageLead:
        'Бібліотека — це не лише полиці з книжками. Тут грають, сперечаються про прочитане, знайомляться і повертаються знову.',
      howTitle: 'Як долучитися',
      how: [
        'Підпишіться на наш Telegram-канал — там з’являються анонси та дати.',
        'Зареєструйтеся на зустріч: кількість місць обмежена.',
        'Приходьте на Maneeži 3–214. Ми чекаємо!',
      ],
      list: [
        {
          id: 'board-games',
          icon: 'dice',
          color: 'yellow',
          title: 'Настільні ігри та мафія',
          short: 'Настілки або мафія — залежно від того, скільки нас збереться і чого захочеться. Для гравців 10+.',
          body: [
            'Збираємося за великим столом і граємо. У що саме — у настільні ігри чи в мафію — вирішуємо на місці: залежить від кількості та бажання учасників.',
            'Це ще й простий спосіб познайомитися та знайти нових друзів.',
          ],
          who: 'Гравці 10+',
          when: 'Дати й час — в анонсах у Telegram',
          bring: 'Гарний настрій. Ігри ми забезпечимо',
        },
        {
          id: 'sleepover',
          icon: 'moon',
          color: 'coral',
          title: 'Ночівля у бібліотеці',
          short: 'Мафія, кіно, страшні історії, піца — і смачний сніданок зранку.',
          body: [
            'Ніч серед книжок: мафія, кіно, настільні ігри на підлозі, страшні секрети та історії, піца та смачний сніданок.',
          ],
          when: 'Дати й час — в анонсах у Telegram',
          bring: 'Як завжди: на чому спати, чим вкриватися, найжахливіший настрій та трошки снеків',
        },
        {
          id: 'book-club',
          icon: 'book',
          color: 'blue',
          title: 'Книжковий клуб для дорослих',
          short: 'Ділимося враженнями про абсолютно різні книжки, прочитані за місяць, і надихаємо одне одного читати.',
          body: [
            'Наші зустрічі — це обмін думками про абсолютно різні книжки. Бо кожен читач та читачка унікальні у своїх уподобаннях і приносять розповіді про свої прочитані за місяць книжки.',
            'Приходьте, якщо прочитали щось цікаве або спіймали нечитуна і шукаєте натхнення.',
          ],
          who: 'Усі дорослі, хто шукає натхнення на читання або має його і хоче поділитися',
          when: 'Раз на місяць, дата — в анонсах у Telegram',
          bring: 'Книжку, яку читаєте зараз або читали минулого місяця, читацький щоденник та улюблений смаколик 😌',
        },
      ],
    },
    books: {
      title: 'Каталог книжок',
      lead: 'Шукайте за назвою чи автором. Каталог оновлюється автоматично з нашої таблиці.',
      teaserTitle: 'Що почитати?',
      teaserText: 'Пошукайте серед понад 5800 книжок — від казок до сучасної прози.',
      searchLabel: 'Назва або автор',
      searchPlaceholder: 'Наприклад, Нордквіст або «Гаррі Поттер»',
      searchButton: 'Шукати',
      locationLabel: 'Де шукати',
      allLocations: 'Усі полиці',
      loading: 'Завантажуємо каталог…',
      error: 'Не вдалося завантажити каталог. Спробуйте оновити сторінку або відкрийте',
      errorLink: 'таблицю з книжками',
      found: (shown: number, total: number) => `Знайдено: ${total}` + (shown < total ? ` · показано ${shown}` : ''),
      none: 'Нічого не знайдено. Спробуйте інше слово або напишіть нам — можливо, книжка вже в дорозі.',
      showMore: 'Показати ще',
      moreShelves: (n: number) => `більше (${n})`,
      lessShelves: 'менше',
      copies: (n: number) => `${n} ${plural(n, 'примірник', 'примірники', 'примірників')}`,
      unknownAuthor: 'Автор невідомий',
      sheetNote: 'Повний список також доступний у',
      sheetLink: 'Google-таблиці',
      coversNote: 'Обкладинки:',
      howTitle: 'Як узяти книжку',
      how: 'Приходьте до бібліотеки у робочі години, оберіть книжку — і беріть додому на місяць. Реєстрація не потрібна.',
    },
    support: {
      title: 'Підтримати нас',
      text: [
        'Наша бібліотека виросла з того, що кожен приносив свою книжку. Тепер їх понад 5800 — і так само кожен внесок, навіть невеликий, тримає нас на плаву.',
        'Найнагальніше — базові витрати. 24 пожертви по 20 € — це оренда за місяць. 206 внесків по 5 € покривають оренду й комунальні послуги. Регулярні щомісячні внески допомагають планувати роботу й робити заходи ще цікавішими.',
      ],
      tax: 'Спільна бібліотека — в переліку організацій із податковими пільгами: пожертви можна відняти від оподатковуваного доходу.',
      button: 'Зробити внесок',
      other: 'Також ми завжди раді каві, серветкам, книжкам, ковбасці чи сиру 🙂',
    },
    faq: {
      title: 'Поширені запитання',
      note: 'Не знайшли відповідь? Напишіть нам у Telegram або на пошту.',
      items: [
        { q: 'Як стати читачем бібліотеки?', a: 'Просто приходьте до бібліотеки та оберіть книжку.' },
        { q: 'На який термін можна взяти книжку?', a: 'Кожну книжку можна взяти на місяць. Якщо потрібно — термін можна подовжити.' },
        { q: 'Я загубив(-ла) книжку. Що робити?', a: 'Потрібно компенсувати її вартість або принести такий самий примірник.' },
        { q: 'Коли ви працюєте?', a: 'Актуальний графік — у Google Maps або в нашому Telegram.' },
        { q: 'Де переглянути список книжок?', a: 'У розділі «Книжки» на цьому сайті — з пошуком за назвою, автором і місцем.' },
        { q: 'Ви такі класні! Як вас підтримати?', a: 'Зробіть донат або принесіть каву, серветки, книжку, ковбаску чи сир.' },
      ],
    },
    documents: { title: 'Наші документи', items: documents.map((d) => ({ label: d.uk, href: d.href })) },
    contacts: { title: 'Контакти', visit: 'Приходьте в гості', map: 'Відкрити на мапі', hours: 'Графік роботи — у Google Maps і Telegram' },
    partners: { title: 'Нас підтримують' },
    footer: { made: 'Зроблено з любов’ю в Таллінні' },
  },

  en: {
    htmlLang: 'en',
    otherLang: { label: 'UA', name: 'Українська' },
    siteName: 'Spilno Library',
    meta: {
      title: 'Spilno Library — Ukrainian books in Tallinn',
      description:
        'Spilno Library is a space for children and adults in Tallinn: Ukrainian books, board games for kids, a book club for adults and community events.',
    },
    nav: { books: 'Books', events: 'Events', about: 'About', support: 'Support', contacts: 'Contacts', menu: 'Menu' },
    hero: {
      kicker: 'A Ukrainian library in Tallinn',
      title: 'Books in your native language — and a place that’s waiting for you',
      text: 'Over 5,800 books for kids and adults, games, clubs and warm gatherings. Just drop by — no sign-up needed.',
      ctaBooks: 'Find a book',
      ctaEvents: 'Our events',
    },
    stats: [
      { value: '5800+', label: 'books in the collection' },
      { value: '4200+', label: 'in Ukrainian' },
      { value: '600', label: 'reader families' },
      { value: '11', label: 'book shelves across Estonia' },
    ],
    about: {
      title: 'Our story',
      lead: 'We want every child in Estonia to have books in their native language, a place to make friends and room to express themselves.',
      timeline: [
        { date: 'March 2022', text: 'A small shelf of Ukrainian literature at the National Library of Estonia.' },
        { date: 'August 2022', text: 'Our own room at Põhjala tehas. The collection grows thanks to readers, the Integration Foundation and the Estonian Ministry of Culture.' },
        { date: 'April 2024', text: 'We moved to Maneeži 3–214 — this is where you’ll find us.' },
        { date: 'Today', text: 'Over 5,800 books, more than 4,200 of them in Ukrainian. 600 families have visited us.' },
      ],
    },
    events: {
      title: 'Events',
      lead: 'Regular gatherings for kids and adults. Announcements, dates and sign-up are in our Telegram channel.',
      more: 'More about our events',
      register: 'Sign up on Telegram',
      whoLabel: 'Who',
      whenLabel: 'When',
      whereLabel: 'Where',
      bringLabel: 'What to bring',
      pageTitle: 'Events at Spilno Library',
      pageLead:
        'A library is more than shelves of books. People play here, argue about what they’ve read, make friends — and keep coming back.',
      howTitle: 'How to join',
      how: [
        'Follow our Telegram channel — that’s where announcements and dates appear.',
        'Sign up for a session: places are limited.',
        'Come to Maneeži 3–214. We’re waiting for you!',
      ],
      list: [
        {
          id: 'board-games',
          icon: 'dice',
          color: 'yellow',
          title: 'Board games and Mafia',
          short: 'Board games or Mafia, depending on how many of us there are and what we feel like. For players aged 10+.',
          body: [
            'We gather around the big table and play. Board games or Mafia? We decide on the spot, depending on how many people come and what they want to play.',
            'It’s also an easy way to meet people and make new friends.',
          ],
          who: 'Players aged 10+',
          when: 'Dates and times are announced on Telegram',
          bring: 'A good mood. We’ll provide the games',
        },
        {
          id: 'sleepover',
          icon: 'moon',
          color: 'coral',
          title: 'Library sleepover',
          short: 'Mafia, films, scary stories, pizza — and a tasty breakfast in the morning.',
          body: [
            'A night among the books: Mafia, films, board games on the floor, scary secrets and stories, pizza and a tasty breakfast.',
          ],
          when: 'Dates and times are announced on Telegram',
          bring: 'The usual: something to sleep on, something to cover yourself with, your most terrifying mood and a few snacks',
        },
        {
          id: 'book-club',
          icon: 'book',
          color: 'blue',
          title: 'Book club for adults',
          short: 'We share impressions of the completely different books we’ve read that month and inspire each other to read.',
          body: [
            'Our meetups are about sharing thoughts on completely different books. Every reader has unique tastes and brings stories about the books they’ve read that month.',
            'Come along if you’ve read something interesting, or if you’re in a reading slump and looking for inspiration.',
          ],
          who: 'All adults looking for inspiration to read, or who have it and want to share',
          when: 'Once a month; the date is announced on Telegram',
          bring: 'A book you’re reading now or read last month, your reading journal and a favourite treat 😌',
        },
      ],
    },
    books: {
      title: 'Book catalogue',
      lead: 'Search by title or author. The catalogue updates automatically from our spreadsheet.',
      teaserTitle: 'Looking for something to read?',
      teaserText: 'Search more than 5,800 books — from fairy tales to contemporary fiction.',
      searchLabel: 'Title or author',
      searchPlaceholder: 'For example, Nordqvist or “Harry Potter”',
      searchButton: 'Search',
      locationLabel: 'Where',
      allLocations: 'All shelves',
      loading: 'Loading the catalogue…',
      error: 'Couldn’t load the catalogue. Try refreshing the page, or open',
      errorLink: 'the book spreadsheet',
      found: (shown: number, total: number) => `Found: ${total}` + (shown < total ? ` · showing ${shown}` : ''),
      none: 'Nothing found. Try another word, or message us — maybe the book is on its way.',
      showMore: 'Show more',
      moreShelves: (n: number) => `more (${n})`,
      lessShelves: 'less',
      copies: (n: number) => `${n} ${n === 1 ? 'copy' : 'copies'}`,
      unknownAuthor: 'Unknown author',
      sheetNote: 'The full list is also available as a',
      sheetLink: 'Google spreadsheet',
      coversNote: 'Covers:',
      howTitle: 'How to borrow a book',
      how: 'Come to the library during opening hours, pick a book and take it home for a month. No registration needed.',
    },
    support: {
      title: 'Support us',
      text: [
        'Our library grew because everyone brought a book. Now there are more than 5,800 — and in the same way, every contribution, however small, keeps us going.',
        'The most urgent needs are the basics. 24 donations of €20 cover a month’s rent. 206 donations of €5 cover rent and utilities. Regular monthly donations help us plan ahead and make our events even better.',
      ],
      tax: 'Spilno Library is on the list of tax-incentive organisations: you can deduct donations from your taxable income.',
      button: 'Donate',
      other: 'We’re also always happy to receive coffee, napkins, books, sausage or cheese 🙂',
    },
    faq: {
      title: 'FAQ',
      note: 'Didn’t find an answer? Message us on Telegram or by email.',
      items: [
        { q: 'How can I become a library member?', a: 'Just come to the library and choose a book.' },
        { q: 'For how long can I keep a book?', a: 'Each book is lent for a month. If needed, you can extend it.' },
        { q: 'I lost a book. What should I do?', a: 'Please compensate its cost or bring the same book.' },
        { q: 'What are your opening hours?', a: 'You’ll find the current schedule on Google Maps or in our Telegram.' },
        { q: 'Where can I see the list of books?', a: 'In the Books section of this site — searchable by title, author and location.' },
        { q: 'You’re amazing! How can I support you?', a: 'Make a donation, or bring coffee, napkins, a book, sausage or cheese.' },
      ],
    },
    documents: { title: 'Our documents', items: documents.map((d) => ({ label: d.en, href: d.href })) },
    contacts: { title: 'Contacts', visit: 'Come and visit', map: 'Open in maps', hours: 'Opening hours are on Google Maps and Telegram' },
    partners: { title: 'Supported by' },
    footer: { made: 'Made with love in Tallinn' },
  },
};

function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

export function path(lang: Lang, p = '') {
  return (lang === 'en' ? '/en/' : '/') + p;
}
