# Chess Pizza

Сайт піцерії: меню, картка товару, кошик і оформлення замовлення з доставкою чи самовивозом. Навчальний проєкт: фронтенд на React працює зі справжнім API на NestJS.

**Сайт:** https://chess-pizza.onrender.com (безкоштовний хостинг засинає без відвідувачів, тому перше відкриття може тривати до хвилини)

![Головна сторінка Chess Pizza](.github/images/home.webp)

## Можливості

- **Меню** — пошук за назвою і складом, категорії, вегетаріанське, сортування. Фільтри зберігаються в URL: посилання відкриває те саме, «назад» їх не скидає.
- **Картка товару** — розмір, тісто й добавки; ціна оновлюється одразу.
- **Кошик** — зберігається в браузері, показує, скільки лишилося до безкоштовної доставки.
- **Оформлення** — доставка чи самовивіз, перевірка полів. Остаточну суму рахує сервер, повторний клік не створює друге замовлення.
- **Дві мови** — українська й англійська.
- **Адаптив і доступність** — телефон, планшет, десктоп; керування з клавіатури, видимий фокус, контраст WCAG AA.

<table>
  <tr>
    <td width="72%"><img src=".github/images/menu.webp" alt="Меню з фільтрами на десктопі" /></td>
    <td width="28%"><img src=".github/images/checkout-mobile.webp" alt="Оформлення замовлення на телефоні" /></td>
  </tr>
</table>

## Стек

| Частина     | Технології                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------- |
| Фронтенд    | React 19, TypeScript, Vite, Tailwind CSS 4, React Router, TanStack Query, Zustand, React Hook Form, Zod |
| UI-кит      | власні компоненти за макетом у Figma, вітрина в Storybook                                               |
| Бекенд      | NestJS 12, Prisma, PostgreSQL, документація OpenAPI                                                     |
| Інструменти | Bun workspaces, Oxlint, Prettier, Docker                                                                |

## Структура

```
chess-pizza/
├─ backend/     API на NestJS: товари, піцерії, замовлення
└─ frontend/    SPA на React
   └─ src/
      ├─ app/        провайдери, роутер, стилі й токени
      ├─ pages/      головна, меню, оформлення, умови, 404
      ├─ widgets/    шапка, футер, кошик, картка товару
      ├─ features/   фільтри, опції товару, кошик, форма, мова
      ├─ entities/   товар, піцерія, дані сайту
      └─ shared/     UI-кит, іконки, API-клієнт, переклади
```

Шари — у дусі Feature-Sliced Design: імпорт лише зверху вниз, це перевіряє лінтер.

## Запуск

Потрібні [Bun](https://bun.com) і Docker Desktop. З кореня репозиторію:

```bash
bun install
bun run db:up
```

Створіть `backend/.env` за зразком `backend/.env.example`, потім у папці `backend/` підготуйте базу й запустіть API:

```bash
bun run db:migrate
bun run db:seed
bun run start:dev
```

В іншому терміналі, з кореня, запустіть сайт:

```bash
bun run dev:web
```

Сайт — <http://localhost:5173>, API — <http://localhost:3000/api/v1>. Вітрина компонентів — `bun run storybook` (<http://localhost:6006>).

Змінні оточення, скрипти й деплой описано в [backend/README.md](backend/README.md).

## Автори

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://github.com/wyrtinx">
        <img src="https://github.com/wyrtinx.png?size=160" width="80" alt="" /><br />
        <b>Царик Аріана Артемівна</b>
      </a><br />
      @wyrtinx · автор
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/ml-da">
        <img src="https://github.com/ml-da.png?size=160" width="80" alt="" /><br />
        <b>Лях Максим Петрович</b>
      </a><br />
      @ml-da · співавтор
    </td>
  </tr>
  <tr>
    <td valign="top">
      <ul>
        <li>архітектура фронтенду, роутер, робота з API</li>
        <li>меню: пошук, фільтри, сортування</li>
        <li>картка товару, кошик, оформлення</li>
        <li>складні компоненти UI-кита, доступність</li>
        <li>бекенд і деплой</li>
      </ul>
    </td>
    <td valign="top">
      <ul>
        <li>головна сторінка</li>
        <li>«Умови сервісу» і сторінка 404</li>
        <li>футер і перемикач мови</li>
        <li>тексти українською й англійською</li>
        <li>прості компоненти: StepCard, Stat, Divider, Tag</li>
      </ul>
    </td>
  </tr>
</table>
