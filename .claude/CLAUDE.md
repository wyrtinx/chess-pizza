# Chess Pizza

## Монорепо

Один репозиторій на **Bun workspaces**:

```
chess-pizza/
├─ .claude/              правила, доки (docs/ — поза git)
├─ backend/              NestJS API
├─ frontend/             React SPA (Vite)
├─ docker-compose.yml    Postgres + Mailpit для розробки
├─ package.json          список воркспейсів, спільні інструменти й скрипти
└─ bun.lock              єдиний lock-файл
```

- Пакетний менеджер — **тільки Bun**. Жодних `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`.
- **Один `bun.lock` у корені.** Lock-файлів у підпапках бути не повинно; якщо з’явився — це помилка, видаляємо й робимо `bun install` з кореня.
- Пакети ставимо **з кореня з `--filter`**: `bun add <пакет> --filter backend` / `--filter frontend` (dev-залежність — ще `-d`). Пакет записується в `package.json` свого воркспейсу, lock оновлюється в корені.
- **Без `--filter` — тільки спільні інструменти репо** (наприклад, Prettier). Залежності застосунків у кореневий `package.json` не ставимо.
- Після `git pull` чи зміни залежностей — `bun install` з кореня.
- У CI і Docker — `bun ci` (те саме, що `bun install --frozen-lockfile`): падає, якщо `bun.lock` розходиться з `package.json`. Для продакшен-образу — `bun install --frozen-lockfile --production`. Локально — звичайний `bun install`.
- Новий воркспейс спершу додаємо в `workspaces` кореневого `package.json`, потім ставимо в нього пакети.

## Лінтер і форматер

Один лінтер і один форматер на весь монорепо; пакети й скрипти — у кореневому `package.json`.

- **Oxlint** (type-aware через `oxlint-tsgolint`), ESLint не використовуємо. Спільні правила — `/.oxlintrc.json`; у воркспейсі — свій `.oxlintrc.json`, який підключає кореневий через `extends` і додає лише своє (плагіни, `env`, винятки). `options.typeAware` і `maxWarnings: 0` — тільки в корені.
- **Prettier** — один `/.prettierrc` у корені (імпорти сортує `@ianvs/prettier-plugin-sort-imports`, класи Tailwind — `prettier-plugin-tailwindcss`, він останній у `plugins`); `.prettierrc` у воркспейсах не заводимо.
- Скрипти з кореня: `bun run lint`, `lint:fix`, `format`, `format:check`; `typecheck` і `build` — для обох воркспейсів, `test` — тільки бекенд; `dev:web` — фронтенд, `storybook` / `build-storybook` — вітрина компонентів, `api:types` — типи фронтенду з `backend/openapi.json`.
- Попередження лінтера вважаються помилками: `bun run lint` із ними падає.
- `.vscode/` — у git: рекомендовані розширення (oxc, Prettier, Tailwind CSS), форматування й автовиправлення при збереженні.

## Git

### Гілки
- **`main`** — стабільна. Вливає в неї **тільки користувач**, з `dev`, звичайним merge commit (не squash — інакше `dev` і `main` розійдуться).
- **`dev`** — робоча гілка.
- **Кожна задача (бекенду чи фронтенду) — окрема гілка від свіжого `dev`:** `feat/<scope>-<коротко>`, `fix/…`, `chore/…` (типи — як у Conventional Commits).

### Хід задачі
1. Після «го» на задачу Claude оновлює локальний `dev` (`git pull`), створює гілку задачі, комітить і пушить її.
2. Claude сам відкриває **PR у `dev`** через `gh` і дає на нього посилання. Заголовок — у форматі Conventional Commits (після squash він стає повідомленням коміту в `dev`), опис — українською: що зроблено, як перевірено.
   - Права на запис у репозиторій має лише акаунт `wyrtinx`. Спершу `gh auth status`; PR створюється без перемикання активного акаунта: `GH_TOKEN="$(gh auth token --user wyrtinx)" gh pr create --base dev …`. Якщо `wyrtinx` у `gh` немає — Claude дає заголовок і опис, PR відкриває користувач.
3. Користувач перевіряє PR і сам натискає **Squash and merge**.
4. Перед наступною задачею Claude видаляє локальну гілку влитої задачі (`git branch -D`: після squash git не бачить її як влиту).

**Claude ніколи не вливає в `dev` і `main`.**

### Загальне
- Поза цим процесом **Claude не запускає git-команди, що щось змінюють** (`init`, `add`, `commit`, `push`, `merge`, `reset` тощо), поки користувач прямо не скаже; тільки підказує команди. Читати (`status`, `diff`, `log`) можна.
- Коміти — Conventional Commits (`feat(orders): …`, `fix(cart): …`, `feat(web): …`).
- `.env` і секрети в git не потрапляють ніколи.

## Документи

Робочі доки — у `.claude/docs/` (поза git):
- `SPEC.md` — поведінка продукту: сценарії, валідація, бонуси, стани. Джерело правди для бекенду й фронтенду.
- `design/HANDOFF.md` — дизайн у Figma: структура файлу, токени, карта файлів.
- `backend/PLAN.md`, `frontend/PLAN.md` — плани частин: задачі, рішення, статус.
- `tooling/` — інструменти й версії: спершу `common.md`, потім `backend.md` чи `frontend.md`.

## Правила фронтенду і бекенду

Підключаються автоматично на початку кожної сесії:
@frontend/RULES.md
@backend/RULES.md
