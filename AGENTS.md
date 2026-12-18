# Правила проекта (`AGENTS.md`)

Зеркало проектных правил для агентных харнессов, читающих `AGENTS.md` (Claude Code, Codex, ZCode и др.). Основной документ: `GEMINI.md`.

1. **Минимум 20 вопросов до правок кода:** перед изменением `src/`, `public/` или `index.html` проведи интервью по `.agents/skills/site-brief-interview/SKILL.md` (5 раундов по 4–5 вопросов), запиши ответы в `brief/BRIEF.md`, проверь `npm run brief:check` (>= 20/24) и получи подтверждение пользователя для `status: approved`.
2. **Реальное фото и анимации HyperFrames:** обязательно запроси реальную фотографию владельца (`public/images/owner-photo.*`) и собери/адаптируй простые 6–10 секундные анимации на HyperFrames (`@hyperframes/player` + `public/hyperframes/`) по `.agents/skills/site-hyperframes-motion/SKILL.md`.
3. **Анти-слоп дизайн:** используй `.agents/skills/site-design-craft/SKILL.md` и его Pre-Flight чеклист (`.agents/skills/site-design-craft/references/preflight-checklist.md`). Запрещены длинные/короткие тире `—`/`–` в интерфейсе, дубли CTA, теги поверх фото и фейковые `<div>`-скриншоты.
4. **Локальная верификация:** после правок кода обязательно запускай `npm run verify` (`build` + `test:smoke` + `test:e2e`) по `.agents/skills/site-qa-smoke-e2e/SKILL.md`.

## Адаптация под ZCode (14.12.2026)

Репозиторий изначально собран под Google Antigravity. Для работы в ZCode адаптировано следующее:

- **Скиллы**: ZCode читает скиллы проекта прямо из `.agents/skills/` (site-brief-interview, site-design-craft, site-hyperframes-motion, site-qa-smoke-e2e). Копировать или переносить их не нужно.
- **Хуки**: в Antigravity правила читаются из `.agents/hooks.json`. В ZCode эквивалент подключён через `<repo>/.zcode/config.json` (`hooks.enabled: true`):
  - `SessionStart` (startup, resume) вызывает `.agents/scripts/session-start.mjs` — напоминает статус брифа в начале сессии;
  - `PreToolUse` c матчером `Edit|Write` вызывает `.agents/scripts/brief-gate.mjs` — блокирует правку `src/`, `public/` и `index.html` через код выхода 2, пока бриф не будет `approved` (>= 20/24 ответов, включая Q10 про реальное фото и Q21 про HyperFrames).
- **Скрипты**: `brief-gate.mjs` понимает и формат Antigravity (`payload.toolCall.args`), и формат ZCode (`payload.tool_input.file_path`); запрет передаётся stderr + кодом выхода 2 (контракт ZCode), `session-start.mjs` выводит текст в stdout (ZCode добавляет его в контекст сессии).
- **`GEMINI.md`** оставлен как основной документ правил (для Antigravity); в ZCode эквивалент этих правил читается из этого `AGENTS.md`.
- Правки агентных конфигов (`.zcode/`, `.agents/`, `brief/`) хук не блокирует: гейт охраняет только код сайта (`src/`, `public/`, `index.html`).
