# Правила фронтенду

Фронтенд сайту Chess Pizza: SPA на React, яка працює зі справжнім API з `backend/`. Проєкт навчальний, **оцінюють саме фронтенд**, тому якість інтерфейсу, верстки й коду тут важливіша, ніж на бекенді. Пишемо разом із Claude; користувач добре знає фронтенд, тому рішення обговорюємо детальніше, ніж на бекенді.

- Поведінка — `.claude/docs/SPEC.md`, дизайн — Figma (`.claude/docs/design/HANDOFF.md`), план і статус задач — `.claude/docs/frontend/PLAN.md`, версії й конфіги — `.claude/docs/tooling/frontend.md`.
- **Якщо SPEC чи Figma чогось не кажуть — питати, а не вигадувати.**

---

## 1. Обсяг

Флоу: **Головна → Меню → Картка товару → Кошик → Оформлення → тост «Замовлення прийнято»**. Плюс сторінки «Умови сервісу» і 404.

- Не робимо: вхід і реєстрацію, профіль, трекінг і «Моє замовлення», бонуси, адмінку. Пункти шапки «Моє замовлення», «Профіль», «Увійти» і кнопку «Реєстрація · −10 %» на Головній **не показуємо**.
- Кошик живе в `localStorage`, сервер перераховує ціни (`POST /orders/quote`, `POST /orders`).
- Години роботи — з `GET /meta` (12:00–23:30). У футері Figma стоїть 11:00 — це застаріле значення.
- Адаптив — три брейкпоінти з Figma: Mobile 375, Tablet 768, Desktop 1440.

---

## 2. Стек

| Що | Вибір |
| --- | --- |
| Рантайм, пакети | **Bun** (пакети — з кореня з `--filter frontend`) |
| Збирання, dev-сервер | **Vite 8**, SPA |
| UI | **React 19**, **TypeScript 6** `strict` + `noUncheckedIndexedAccess` (7 не підтримує `openapi-typescript`) |
| Стилі | **Tailwind CSS 4** (`@tailwindcss/vite`), токени Figma — у `@theme` |
| Маршрути | **React Router 8** |
| Дані з API | **TanStack Query 5** + **openapi-fetch**; типи — **openapi-typescript** з `backend/openapi.json` |
| Кошик | **Zustand 5** + `persist` (`localStorage`) |
| Форми | **React Hook Form 7** + **Zod 4** (`@hookform/resolvers`) |
| Примітиви UI | **свої**, без UI-бібліотек (розділ 7) |
| Іконки | **свої** — SVG зі сторінки Icons у Figma, скрипт генерує TSX (розділ 7) |
| Вітрина компонентів | **Storybook 11** (розділ 7) |
| Тести | **немає** (розділ 11) |

**Браузери:** дві останні версії Chrome, Edge, Firefox і Safari (разом з iOS). На `<dialog>`, `@starting-style`, `:has()` і контейнерні запити можна спиратися без запасних варіантів.

**Версії — найновіші стабільні** (без `rc` / `beta` / `next` / `canary`): перед установкою `npm view <пакет> dist-tags`. Виняток — з причиною в таблиці `.claude/docs/tooling/frontend.md`. Перед використанням незнайомого API свіжої версії — **звірятися з документацією через context7**, а не з пам’яті.

---

## 3. Структура

Шари в дусі Feature-Sliced Design:

```
frontend/
├─ scripts/              build-icons.ts
└─ src/
   ├─ main.tsx
   ├─ app/               App.tsx — провайдери + RouterProvider
   │  ├─ providers/      query-client.ts …
   │  ├─ router/         router.ts, RootLayout/
   │  └─ styles/         index.css (@theme), tokens.css (змінні Figma)
   ├─ pages/             home/ menu/ checkout/ terms/ not-found/
   ├─ features/          дії користувача: cart/ product-options/ menu-filters/ checkout-form/
   ├─ entities/          предметні сутності: product/ pizzeria/ meta/
   └─ shared/
      ├─ ui/             примітиви з Figma: Button/ Dialog/ TextField/ … + index.ts
      ├─ assets/icons/   svg/ (з Figma) · tsx/ (згенеровані) · index.ts (згенерований)
      ├─ api/            client.ts, schema.d.ts (згенерований), errors.ts + index.ts
      ├─ i18n/           messages/ (en.ts, uk.ts), locale.ts, translate.ts, I18nProvider/, use-t.ts + index.ts
      └─ lib/            cn.ts, format-price.ts, phone.ts … + index.ts
```

Слайс зсередини (приклад):

```
features/cart/
├─ index.ts              публічний API слайсу: CartPanel, useCart …
├─ model/                cart-store.ts
├─ lib/                  merge-lines.ts
└─ ui/
   ├─ CartPanel/         CartPanel.tsx
   └─ CartLine/          CartLine.tsx
```

**Шари й залежності**
- Імпорт — **тільки вниз**: `app → pages → features → entities → shared`. Слайси одного шару (`features/cart` і `features/menu-filters`) один одного не імпортують.
- Сегменти слайсу: `ui/`, `model/` (стан, хуки), `api/` (запити), `lib/` (чисті функції). Заводимо лише ті, що потрібні.

**Імена**
- Компоненти — **PascalCase**: папка й файл (`Button/Button.tsx`, `Button.stories.tsx` поруч).
- Усе інше — **kebab-case**: шари, слайси, сегменти, хуки, утиліти (`menu-filters/`, `use-cart.ts`, `format-price.ts`).

**Імпорти й barrel-файли**
- Снаружи — **через barrel** і аліас `@/`: `import { Button, Text } from '@/shared/ui'`, `import { CartPanel } from '@/features/cart'`. Глибокі шляхи (`@/shared/ui/Button/Button`, `@/features/cart/ui/...`) заборонені.
- Barrel є в кожного сегмента `shared` (`ui`, `api`, `i18n`, `lib`), в іконок (генерує скрипт) і в кожного слайсу (`index.ts` у корені слайсу — його публічний API). У сегментах слайсів (`features/cart/ui/`) і в папках компонентів слайсів свого `index.ts` немає.
- **Усередині** сегмента чи слайсу — тільки **відносні** імпорти (`../Text`), ніколи через власний barrel: інакше цикл.
- У barrel — лише явні іменовані експорти (`export { Button } from './Button/Button'`), без `export *`.
- Важких залежностей у `shared` не кладемо — їх отримала б кожна сторінка; таке живе в `features`.
- Перевіряє лінтер (`frontend/.oxlintrc.json`): `import/no-cycle`; `no-restricted-imports` — глибокі шляхи через `@/`, а в `overrides` по шарах — імпорт угору й між слайсами одного шару, у `shared` — будь-який `@/`. Відносні шляхи, що виходять за межі слайсу (`../../features/…`), лінтер не ловить — так не пишемо.
- Чому barrel без плагінів і що робити, якщо проєкт виросте, — `.claude/docs/tooling/frontend.md`, розділ «Barrel-файли».

**Інше**
- Без розширень в імпортах (`import { App } from './App'`).
- Згенероване (`schema.d.ts`, іконки й їхній `index.ts`) руками не правимо — тільки перегенеровуємо.

---

## 4. Робота з API

- Типи — **тільки з `backend/openapi.json`**: `bun run api:types`. Змінився API бекенду — перегенерувати типи в тому ж PR. Типи з Prisma й код бекенду не імпортуємо.
- Один клієнт `openapi-fetch`; запити — через хуки TanStack Query, не `fetch` у компонентах.
- Де живуть запити: **читання** — у сутності (`entities/product/api/`: ключі запитів + `useProducts`), **мутації** — у фічі, яка їх виконує (`features/checkout-form/api/`: `useOrderQuote`, `useCreateOrder`). У `shared/api/` — лише клієнт, `schema.d.ts` і розбір помилок.
- Адреси — відносні (`/api/v1/...`, `/files/...`): у dev їх проксує Vite на `localhost:3000`, на проді фронт і API — один сайт (`.claude/backend/RULES.md`, розділ 6).
- **Гроші — копійки, цілі числа**, як в API. Гривні — лише при показі, однією функцією форматування.
- Ціни в картці товару й у кошику рахуються на клієнті з `GET /meta` (розміри, добавки, доставка, самовивіз) — щоб усе оновлювалося миттєво. **Підсумок оформлення й ціну замовлення дає сервер** (`POST /orders/quote`); розійшлися — правий сервер.
- Помилки API приходять у форматі `{ code, details[].code }`: тексти для людей — з i18n за кодом, `message` сервера користувачу не показуємо.
- `POST /orders` — із заголовком `Idempotency-Key` (`crypto.randomUUID()`): один ключ на спробу оформлення, повтор після збою — з тим самим ключем.

---

## 5. Стан

| Що | Де |
| --- | --- |
| Дані з сервера (меню, піцерії, `/meta`) | TanStack Query |
| Кошик | Zustand + `persist`, ключ `localStorage` з версією схеми |
| Форма оформлення | React Hook Form + Zod |
| Мова | свій контекст + `localStorage` |
| Фільтри меню, відкрита картка товару | **URL** (`?q=&category=&veg=&sort=`, `?product=<id>`) |
| Решта UI | локальний стан компонента |

- URL: посилання відкриває те саме, «назад» і перезавантаження не скидають фільтри, на мобільному «назад» закриває bottom sheet товару. Значення за замовчуванням в URL не пишемо; пошук оновлює URL з debounce і `replace` (без нового запису в історії).

- Кошик зберігає **лише вибір** (товар, розмір, тісто, добавки, кількість), не ціни й не назви — їх беремо з актуального меню.
- Однакові позиції (товар + розмір + тісто + відсортовані добавки) склеюються за кількістю. Ліміти — SPEC 5.4: 1–99 шт. на позицію, до 30 позицій.
- Товар зник з меню чи сховався — позиція позначається недоступною і в замовлення не йде.

---

## 6. Стилі й дизайн

- **Figma — джерело правди** для вигляду; HTML-прототип — ні.
- Токени Figma — CSS-змінні з тими самими іменами, що в code syntax Figma (`--color-bg-page`, `--space-16`, `--layout-page-gutter`), у `app/styles/tokens.css`; режими Mobile / Tablet / Desktop — медіазапитами `sm` / `lg`. `@theme` в `app/styles/index.css` відкриває їх як утиліти, а стандартні шкали Tailwind (палітра, відступи, розміри тексту, тіні, брейкпоінти) вимкнено — інших класів просто немає.
- Класи: кольори — `bg-page`, `bg-accent-hover`, `text-primary`, `text-icon-default`, `border-control`, `divide-divider`, контур SVG — `stroke-accent`; відступи й розміри — за іменем токена, **у пікселях**: `p-16` = 16 px, `gap-grid`, `px-gutter`, `py-section`, `min-h-touch`, `px-control-pad-x-md`; текст — стиль Figma: `text-h1`, `text-body-m`, `text-label-nav` + `font-heading` (Rubik) для Heading / Code / Number, решта — Manrope за замовчуванням; радіуси — `rounded-sm` … `rounded-lg`; тіні — `shadow-s`, `shadow-focus-ring`; ширина контенту — `max-w-content`.
- **Довільних значень немає** (`bg-[#aa5921]`, `p-[13px]`): бракує токена — додаємо в тему (і в `cn.ts`, якщо це нове ім’я тексту, відступу чи тіні).
- **Голих чисел у темі теж немає:** кожне значення в `@theme inline` — `var(--…)` на змінну Figma з `tokens.css`. Розміру компонента немає серед змінних (висота лічильника, знак логотипа) — спершу заводимо змінну у Figma (колекція Spacing, група `size/`, scope `WIDTH_HEIGHT`, code syntax `var(--size-…)`) і прив’язуємо до компонента, потім переносимо в `tokens.css`. Виняток — значення, які у Figma задані стилями, а не змінними (розміри й висота рядка текстових стилів, тіні з Effect styles), а також `--radius-*`, чиї імена збігаються з code syntax змінних Figma: їх пишемо в `@theme` числами, як у Figma; колір у них — через `var(--…)`, якщо у Figma він прив’язаний до змінної (кільця фокуса), інакше — як у стилі (тіні Shadow/*).
- **`tokens.css` пов’язаний з Figma лише вмістом**: його вивантажено з Figma один раз і доповнюємо руками (імена — code syntax Figma, значення — ті самі). Синхронізації немає: змінилася чи з’явилася змінна у Figma — переносимо в `tokens.css` у тому ж PR.
- Шрифти Rubik і Manrope — локально (self-host), без запитів до Google Fonts.
- Mobile-first; брейкпоінти — `sm` 640, `lg` 1024 (HANDOFF, «Адаптив»).
- Умовні класи — через `cn()`; класи сортує Prettier.
- Рух: модалки й шторки — fade + scale / slide 160–220 мс ease-out, закриття дзеркальне; `prefers-reduced-motion` вимикає анімації.

---

## 7. Компоненти, примітиви й іконки

- **Примітиви пишемо самі**, без UI-бібліотек (shadcn, Radix, Base UI, Headless UI тощо).
- Модалка й шторка (картка товару, кошик, bottom sheet) — нативний **`<dialog>`** через `showModal()`: Esc, верхній шар, `::backdrop` і недоступний фон браузер дає сам; блокування скролу й повернення фокусу — наші.
- Решта інтерактивного (select «Коли», сортування, Segmented, тости) — за патернами **WAI-ARIA APG**: ролі, `aria-*`, клавіатура, фокус.
- Компоненти, варіанти й props — як у Figma: назви компонентів і рядок «У коді: props …» з опису на дошці компонента.
- **Компонент `shared/ui` — за зразком `Spinner`:**
  - `Spinner/Spinner.tsx` експортує компонент і його типи (`SpinnerProps`, `SpinnerSize`, `SpinnerTone`); `Spinner/Spinner.stories.tsx` — поруч; у `shared/ui/index.ts` — `export { Spinner, type SpinnerProps, … } from './Spinner/Spinner'`.
  - Props розширюють props кореневого тегу (`ComponentProps<'output'>`, `SVGProps` …) через `Omit` того, що компонент задає сам; `className` склеюється через `cn`.
  - Варіанти — об’єкт-мапа класів `satisfies Record<Tone, …>`, без cva та інших бібліотек; числові розміри з Figma (16 / 20 / 24) — числом у props.
  - Тексти (`aria-label`, приховані підписи) — з i18n: спільні — у `common.*`.
  - Роль — нативним тегом, якщо він є (`<output>` замість `role="status"`, `<hr>` замість `role="separator"`): так вимагає `jsx-a11y/prefer-tag-over-role`.
  - Story: `title: 'Atoms/<Name>'` чи `'Molecules/<Name>'` — як сторінка Figma; `Default` з контролами + `Variants` з усіма варіантами й станами дошки; на тлі, як у Figma (`onAccent` — на `bg-accent`). Вкладка Accessibility — без порушень.
  - Бракує класу (колір, анімація) — додаємо токен у `app/styles/index.css`, довільних значень не пишемо.
- **Іконки** — SVG зі сторінки Icons у Figma (45 іконок у стилі Lucide):
  - `src/shared/assets/icons/svg/` — вихідні SVG (варіант `Size=24`), вивантажені з Figma через MCP без змін; `tsx/` — по компоненту на іконку; `index.ts` — barrel. Усе в `tsx/` і `index.ts` генерує `frontend/scripts/build-icons.ts` (`bun run icons`), руками не правимо. Повторний запуск нічого не змінює.
  - Імена — з Figma: `Icon/userPlus` → `svg/user-plus.svg` → `UserPlusIcon`.
  - `IconBase/IconBase.tsx` (пишемо руками) — спільний `<svg>`: `viewBox 0 0 24 24`, контур `currentColor` товщиною 2.5, `round`, `shrink-0`. У Figma товщина масштабується з розміром (2.5 / 2.08 / 1.67), тож один `viewBox 24` дає всі три варіанти. Скрипт падає, якщо SVG має інший `viewBox`, заливку чи іншу товщину.
  - API: `<SearchIcon size={20} className="text-icon-muted" />`; `size` — **числом** 16 / 20 / 24 (як у Figma), за замовчуванням 24; решта props — від `<svg>`. Іконки **завжди декоративні** (`aria-hidden`, `focusable="false"`): підпис дає кнопка чи текст поруч.
  - Нова іконка: додати набір `Icon/<name>` у Figma → вивантажити `Size=24` у `svg/` → `bun run icons`.
- **Storybook** — у кожного компонента `shared/ui` поруч лежить `Component.stories.tsx` з усіма варіантами й станами з дошки Figma; новий компонент без story не вважається готовим.
  - Формат — **CSF 4** (фабрики): `import preview from '#.storybook/preview'`, `const meta = preview.meta({ component })`, `export const Primary = meta.story({ … })`; без `default export`. Аліас `#.storybook/preview` — у `imports` з `frontend/package.json`.
  - Конфіг — `frontend/.storybook/`: фон за замовчуванням `bg/page`, ширини 375 / 768 / 1440, перемикач мови на панелі, аддони Docs і Accessibility (axe). Порушення з вкладки Accessibility виправляємо так само, як помилки лінтера.
- Фото товарів — `<img>` з `object-fit: cover`, `loading="lazy"`, фолбек — штриховка `Stripes`, як у Figma.

---

## 8. Стани даних

Правила — SPEC 4.3:
- Перше завантаження блоку → скелетон тієї ж форми й розміру (нічого не стрибає).
- Дія кнопкою → кнопка в стані loading, повторний клік заблоковано.
- Дрібні правки (+/− у кошику, видалення) — одразу на екрані.
- Помилка завантаження → Alert danger зі «Спробувати ще».
- Індикатор — лише якщо очікування > 300 мс; показали — тримаємо мінімум 300 мс.

---

## 9. Мови

- Українська (за замовчуванням) і англійська. Мова визначається за браузером (`uk`, `ru`, `be` → українська, інакше англійська), перемикач — у футері, вибір зберігається в `localStorage`, `<html lang>` оновлюється.
- Тексти інтерфейсу — по одному словнику на мову (`shared/i18n/en.ts`, `uk.ts`), ключі згруповані за сторінками. **`en` — еталон**, тип `uk` виводиться з нього: пропущений ключ — помилка TypeScript. **Жодного тексту, вписаного прямо в JSX.**
- Назви й склад товарів, адреси піцерій приходять з API як `{ uk, en }`.
- Ціна — `249 ₴`; телефон показуємо за E.123 (`+380 67 000 11 22`) з нерозривними пробілами.

---

## 10. Доступність

- Семантичні теги: `<button>` для дій, `<a>` / `<Link>` для переходів, `<main>`, `<nav>`, заголовки по порядку.
- Видимий фокус — кільце з Figma (`border/focus` + Focus/Glow); `outline: none` без заміни — заборонено.
- Touch-таргети ≥ 44 px на мобільному.
- Поля — з `<label>`; помилки — `aria-invalid` + `aria-describedby`; після невдалої спроби оформити фокус переходить на перше неправильне поле (SPEC 3.6).
- Зображення — з `alt` (декоративні — `alt=""`); іконки без тексту — з `aria-label` на кнопці.

---

## 11. Стиль коду

- TypeScript `strict` + `noUncheckedIndexedAccess`. **Ніякого `any`** — `unknown` і звуження типу.
- Oxlint (плагіни `react`, `jsx-a11y`) + Prettier, запуск із кореня. Попередження — теж помилка.
- Лише функціональні компоненти й **іменовані експорти**; `default export` — тільки там, де його вимагає інструмент (`vite.config.ts`, `.storybook/main.ts` і `preview.tsx`).
- Без `console`.
- Імпорти сортує Prettier. CSS-імпорти — **останніми** у файлі: імпорт без змінних (`import './x.css'`) плагін не переносить, він ділить список на частини.
- Код, імена й коментарі — англійською.
- **Коментарів майже не пишемо.** Код має читатися з імен і структури. Коментар — тільки в найнезрозуміліших місцях, де без нього код точно прочитають неправильно й «полагодять»: число, що на вигляд не збігається з Figma (`strokeWidth: 3` дає 2 / 2.5 / 3), навмисне відхилення від Figma чи обхідне рішення. Один рядок. Сумніваєшся — не пиши.
  - Не пишемо: що робить компонент чи функція, JSDoc до props, що переказує назву (`tone`, `size`), розділові коментарі, пояснення очевидних класів чи токенів.
- **Тестів немає.** Перед «готово» обов’язково: `bun run typecheck`, `bun run lint`, `bun run format:check`, `bun run build` і перевірка в браузері на трьох ширинах (375 / 768 / 1440).

---

## 12. Як працюємо з Claude

1. **Спочатку план, потім код.** Короткий план (які файли й що в них) → чекати «го» → робити все з плану. Що виходить за план — зупинитися й спитати.
2. Перед новим компонентом чи екраном Claude дивиться його у Figma (усі варіанти й брейкпоінти) і пропонує API компонента (props, варіанти) — **його погоджуємо до коду**.
3. **Окремий PR на кожен компонент UI-кита** (компонент + story). Незалежні компоненти можуть бути відкриті одночасно (кожен від `dev`); залежний (`Button` використовує `Spinner`) — після squash того, на чому стоїть. Порядок — у `.claude/docs/frontend/PLAN.md`.
4. Екран — окремий PR: збирання з готових компонентів → стани (завантаження, помилка, порожньо) → адаптив → перевірка в браузері.
5. Після задачі — короткий звіт: що зроблено, як перевірено (скріни ширин), що лишилося.
6. Git — процес із `.claude/CLAUDE.md`, розділ «Git».
