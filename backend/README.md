# Chess Pizza — бекенд

API сайту Chess Pizza: NestJS 12 на Bun, TypeScript 6, ESM, PostgreSQL 18 через Prisma.

## Запуск

Потрібні Bun і Docker Desktop. Команди встановлення й Docker — з кореня монорепо (lock-файл один, `bun.lock` у корені):

```bash
bun install      # ставить залежності й генерує клієнт Prisma
bun run db:up    # Postgres і Mailpit у Docker, чекає, поки стануть healthy
```

У `backend/` створіть `.env` і `.env.test` за зразком `.env.example` (значення для локального Docker — у коментарях файлу). Далі — з папки `backend/`:

```bash
bun run db:migrate        # застосувати міграції до бази розробки
bun run db:migrate:test   # застосувати міграції до тестової бази (для smoke-тестів)
bun run db:seed           # меню, добавки, піцерії й адмін (ADMIN_*); повторний запуск безпечний
```

```bash
bun run start:dev    # розробка: збирання nest build + перезапуск під Bun
bun run build        # збирання в dist/
bun run start:prod   # запуск зібраного: bun dist/main.js
```

Перевірка: `GET http://localhost:3000/api/v1/health` → `{ "status": "ok" }`.

Документація API (Scalar): <http://localhost:3000/docs> — якщо `DOCS_ENABLED=true`. Ендпоінти описані там, а не в цьому файлі; контракт для фронтенду — `openapi.json` (оновлюється скриптом `openapi` після кожної зміни API).

Запускати `.ts` напряму через Bun не можна: збирає тільки `nest build`, бо разом із ним працює CLI-плагін Swagger.

## Локальні сервіси (Docker Compose)

| Сервіс   | Адреса                  | Навіщо                                             |
| -------- | ----------------------- | -------------------------------------------------- |
| Postgres | `localhost:5432`        | бази `chess_pizza` (розробка) і `chess_pizza_test` |
| Mailpit  | `localhost:1025` (SMTP) | приймає всю пошту локально й у тестах              |
| Mailpit  | <http://localhost:8025> | перегляд листів і HTTP API                         |

Користувач і пароль Postgres — `chess` / `chess`. Порти відкриті лише на `localhost`.

`bun run db:down` (з кореня) зупиняє контейнери; дані бази лишаються в томі `chess-pizza_postgres-data`.

## Скрипти

| Скрипт            | Що робить                                                                          |
| ----------------- | ---------------------------------------------------------------------------------- |
| `build`           | `nest build` (tsc + CLI-плагін Swagger)                                            |
| `start`           | зібрати й запустити під Bun                                                        |
| `start:dev`       | те саме з перезапуском при зміні файлів                                            |
| `start:prod`      | `bun dist/main.js`                                                                 |
| `typecheck`       | `tsc --noEmit`                                                                     |
| `test`            | `bun test` — smoke-тести потребують `db:up`, `db:migrate:test` і `MAILPIT_API_URL` |
| `test:watch`      | `bun test --watch`                                                                 |
| `openapi`         | зібрати й записати контракт API в `openapi.json`                                   |
| `db:generate`     | згенерувати клієнт Prisma в `src/generated/prisma`                                 |
| `db:migrate`      | `prisma migrate dev` — створити й застосувати міграцію                             |
| `db:migrate:test` | `prisma migrate deploy` на базу з `.env.test`                                      |
| `db:deploy`       | `prisma migrate deploy` на базу з `DATABASE_URL` (так стартує Docker-образ)        |
| `db:seed`         | `prisma db seed` — стартові дані з `prisma/seed.ts` (у базу з `.env`)              |
| `db:studio`       | Prisma Studio                                                                      |

Після `db:migrate` Prisma 7 сама не запускає ні `generate`, ні seed: клієнт оновлює `db:generate`, дані — `db:seed`.

З кореня монорепо: `bun run lint`, `lint:fix`, `format`, `format:check`, `typecheck`, `test`, `build`, `openapi`, `db:up`, `db:down`.

## Змінні оточення

Перевіряються схемою при старті: без потрібної змінної або з неправильним значенням застосунок не запускається. Bun сам читає `.env`, а під час `bun test` — ще й `.env.test`.

| Змінна              | За замовчуванням | Навіщо                                                                                |
| ------------------- | ---------------- | ------------------------------------------------------------------------------------- |
| `NODE_ENV`          | —                | `development`, `test` або `production`                                                |
| `PORT`              | `3000`           | порт HTTP-сервера                                                                     |
| `DATABASE_URL`      | —                | рядок підключення до PostgreSQL (`postgresql://…`)                                    |
| `CORS_ORIGINS`      | —                | дозволені origin фронтенду через кому (`http://localhost:5173`)                       |
| `TRUST_PROXY`       | `0`              | скільки проксі перед застосунком: `0` локально, `1` за проксі хостингу                |
| `DOCS_ENABLED`      | `false`          | `true` — документація API на `/docs`                                                  |
| `LOG_LEVEL`         | `info`           | рівень логів pino; `silent` вимикає (зручно в `.env.test`)                            |
| `BODY_LIMIT`        | `100kb`          | ліміт розміру JSON-тіла запиту                                                        |
| `PUBLIC_FILES_URL`  | —                | адреса файлів із `assets/`: `http://localhost:3000/files` локально, `/files` на проді |
| `WEB_DIST_DIR`      | —                | папка зібраного фронтенду; задана — бекенд віддає сайт (у Docker-образі задано)       |
| `SMTP_HOST`         | —                | SMTP-сервер: `localhost` (Mailpit) або `smtp.gmail.com`; порожньо — пошту вимкнено    |
| `SMTP_PORT`         | —                | `1025` (Mailpit) або `465` (Gmail); потрібен, якщо задано `SMTP_HOST`                 |
| `SMTP_SECURE`       | `false`          | `true` — TLS одразу (порт 465)                                                        |
| `SMTP_USER`         | —                | логін SMTP; обов'язковий, якщо задано `SMTP_HOST` і `NODE_ENV=production`             |
| `SMTP_PASS`         | —                | пароль SMTP (у Gmail — «пароль застосунку»); як і `SMTP_USER`                         |
| `MAIL_FROM`         | —                | відправник: `Chess Pizza <адреса>`; потрібен, якщо задано `SMTP_HOST`                 |
| `JWT_ACCESS_SECRET` | —                | секрет підпису access JWT, ≥ 32 символи (`openssl rand -base64 48`)                   |
| `COOKIE_SECURE`     | `false`          | `true` — cookie сесії лише через HTTPS; при `NODE_ENV=production` обов'язково `true`  |

Лише для `db:seed` (застосунок їх не читає):

| Змінна           | Навіщо                                                                            |
| ---------------- | --------------------------------------------------------------------------------- |
| `ADMIN_EMAIL`    | e-mail адміністратора                                                             |
| `ADMIN_PASSWORD` | пароль, ≥ 8 символів; задається лише при створенні, повторний seed його не змінює |
| `ADMIN_NAME`     | ім'я, ≥ 2 символи                                                                 |

Лише для тестів (`.env.test`), застосунок її не читає:

| Змінна            | Навіщо                                                                        |
| ----------------- | ----------------------------------------------------------------------------- |
| `MAILPIT_API_URL` | HTTP API Mailpit (`http://localhost:8025`), з якого smoke-тести читають листи |

## Деплой

Прод — один Docker-образ (`Dockerfile` у корені монорепо) на **Render** (Free) і база на **Neon** (Free). Бекенд сам віддає зібраний фронтенд, тому сайт, API (`/api/v1`), фото (`/files`) і документація (`/docs`) живуть на одній адресі: cookie й відносні адреси фронтенду працюють без CORS і проксі.

Образ збирає фронтенд і бекенд, а при старті виконує `db:deploy` (міграції) і `bun dist/main.js`. Перевірити локально (з кореня, база — Postgres із `db:up`):

```bash
docker build -t chess-pizza .
docker run --rm -p 3000:3000 -e NODE_ENV=production -e COOKIE_SECURE=true -e PUBLIC_FILES_URL=/files \
  -e CORS_ORIGINS=http://localhost:3000 -e JWT_ACCESS_SECRET=<32+ символи> \
  -e DATABASE_URL=postgresql://chess:chess@host.docker.internal:5432/chess_pizza chess-pizza
```

Перше розгортання:

1. **Neon:** створити проєкт (регіон — Frankfurt, `aws-eu-central-1`) і скопіювати рядок підключення **без** `-pooler` у хості: `migrate deploy` потребує прямого з'єднання.
2. **Render:** New → Blueprint → цей репозиторій. Сервіс описано в `render.yaml` (гілка `main`, перевірка `/api/v1/health`); `JWT_ACCESS_SECRET` Render генерує сам, а `DATABASE_URL` (з Neon) і `CORS_ORIGINS` (адреса сайту, наприклад `https://chess-pizza.onrender.com`) вписати у формі Blueprint.
3. Перший деплой сам застосує міграції. Далі один раз заповнити базу — з `backend/`, з `ADMIN_*` для адміна:

   ```bash
   DATABASE_URL="<рядок Neon>" ADMIN_EMAIL=… ADMIN_PASSWORD=… ADMIN_NAME=… bun run db:seed
   ```

Далі кожен merge у `main` розгортається сам. Безкоштовний сервіс Render засинає після 15 хв без запитів, і перше відкриття після цього чекає ~1 хв. Пошта на проді вимкнена (`SMTP_HOST` не задано): вітрина листів не надсилає. Увімкнути Gmail на безкоштовному Render не можна: він блокує вихідні порти 25, 465 і 587. Потрібен платний тариф або SMTP-сервіс з іншим портом (наприклад, 2525), тоді — додати `SMTP_*` і `MAIL_FROM` у Render.
