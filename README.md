<div id="top"></div>

<div align="center">

<img src="./public/brand/eureka-banner.png" alt="Eureka Banner" width="520" />

**Upload your notes. Get a live class.**
_A multi-agent AI classroom that teaches from your own material. Built for CodeBuild 2.0 at DTU._

<br />

[![CI](https://github.com/TheVicky1/Eureka/actions/workflows/ci.yml/badge.svg)](https://github.com/TheVicky1/Eureka/actions/workflows/ci.yml)
[![Security](https://github.com/TheVicky1/Eureka/actions/workflows/security.yml/badge.svg)](https://github.com/TheVicky1/Eureka/actions/workflows/security.yml)
[![CD & Release](https://github.com/TheVicky1/Eureka/actions/workflows/cd.yml/badge.svg)](https://github.com/TheVicky1/Eureka/actions/workflows/cd.yml)

[About](#about) · [Getting Started](#getting-started) · [Repository Layout](#repository-layout) · [Team](#team) · [CI/CD](#cicd--quality-gates) · [Contributing](#contributing) · [Credits](#credits)

</div>

---

## About

Eureka turns a PDF, a slide deck or a topic into a live lesson. A Teacher agent explains and draws on a whiteboard, a Questioner asks what you did not think to ask, and a Challenger raises the classic misconception so it gets fixed in class. Quizzes are graded with reasons, and the class comes back to what you got wrong.

Eureka is built on [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) v1.6.1 (MIT) by THU-MAIC. See [UPSTREAM.md](UPSTREAM.md) for the exact version and how we pull upstream fixes.

### Target features

| # | Feature | Owner | Issue |
| --: | :--- | :--- | :--- |
| 1 | One-click lesson generation from your notes | @OfficialAbhinavSingh | [#16](https://github.com/TheVicky1/Eureka/issues/16) |
| 2 | Multi-agent classroom (Teacher, Questioner, Challenger) | @OfficialAbhinavSingh | [#17](https://github.com/TheVicky1/Eureka/issues/17) |
| 3 | Whiteboard plus voice | @Viscous106 | [#26](https://github.com/TheVicky1/Eureka/issues/26), [#27](https://github.com/TheVicky1/Eureka/issues/27) |
| 4 | Deep Interactive Mode | @CodedStars-hub | [#28](https://github.com/TheVicky1/Eureka/issues/28) |
| 5 | Project-Based Learning v3 | @Viscous106 | [#29](https://github.com/TheVicky1/Eureka/issues/29) |
| 6 | Quizzes with AI grading | @OfficialAbhinavSingh | [#18](https://github.com/TheVicky1/Eureka/issues/18) |
| 7 | Agent workbench | @CodedStars-hub | [#25](https://github.com/TheVicky1/Eureka/issues/25) |
| 8 | 26 built-in teaching skills | @CodedStars-hub | [#19](https://github.com/TheVicky1/Eureka/issues/19) |
| 9 | Exports in every format | @Viscous106 | [#30](https://github.com/TheVicky1/Eureka/issues/30) |
| 10 | Provider-neutral models | @TheVicky1 | [#13](https://github.com/TheVicky1/Eureka/issues/13) |
| 11 | Chat-app integration (OpenClaw, Slack, Telegram) | @TheVicky1 | [#15](https://github.com/TheVicky1/Eureka/issues/15) |

The full plan, with priorities, lives in the tracking issue [#31](https://github.com/TheVicky1/Eureka/issues/31).

---

## Getting Started

### Prerequisites

- Node.js 22 (`>= 22.19.0`, see [`.nvmrc`](.nvmrc)). Node 25+ is not supported yet: its built-in `localStorage` breaks the jsdom unit tests.
- pnpm 10 (`corepack enable` picks the version from `package.json`)
- Docker, for the local PostgreSQL (`pnpm db:up`). Any other PostgreSQL works too.
- One model provider API key (OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, a local Ollama, ...)

### 1. Install

```bash
git clone https://github.com/TheVicky1/Eureka.git
cd Eureka
pnpm install          # also builds the workspace packages in packages/
```

### 2. Configure a model

```bash
cp .env.example .env.local
cp openmaic.example.yml openmaic.yml
```

Put your key in `.env.local` (for example `OPENAI_API_KEY=sk-...`) and point a slot at it in `openmaic.yml`. Keys stay in `.env.local` and are referenced as `${VAR}`:

```yaml
providers:
  openai:
    preset: openai
    apiKey: ${OPENAI_API_KEY}

slots:
  llm: openai:gpt-5.5
```

Any provider works the same way. The full list of presets and slots is in [configuration.mdx](packages/docs/content/docs/configuration.mdx) and [supported-models.mdx](packages/docs/content/docs/supported-models.mdx).

### 3. Start the database

```bash
pnpm db:up
```

Then uncomment the local `DATABASE_URL` line in `.env.local`:

```bash
DATABASE_URL=postgres://openmaic:openmaic-dev@127.0.0.1:5432/openmaic
```

The server refuses to start without `DATABASE_URL`. `pnpm db:down` stops the database and keeps its data.

### 4. Run

```bash
pnpm dev
```

Open http://localhost:3000, upload a PDF or type a topic, and generate a classroom.

### Everyday commands

| Command | What it does |
| :--- | :--- |
| `pnpm dev` | Dev server on port 3000 |
| `pnpm check` / `pnpm format` | Prettier check / fix |
| `pnpm lint` | ESLint |
| `npx tsc --noEmit` | Type check |
| `pnpm check:i18n-keys` | Every locale has the same keys as `en-US` |
| `pnpm test` | Unit tests (Vitest) |
| `pnpm test:e2e` | Playwright end-to-end tests (needs a build and a database) |
| `pnpm build` | Production build |
| `pnpm eval:*` | Model-quality evals under `eval/` (need a provider key) |

---

## Repository Layout

```text
Eureka/
├── app/                 Next.js App Router: pages and API routes (app/api/*)
├── components/          React UI: classroom stage, scene renderers, whiteboard, workbench
├── lib/                 App logic, grouped by feature
│   ├── server/          Server-only code: generation jobs, agent runtime, model config, PBL v3
│   ├── orchestration/   Multi-agent director and the built-in agent roster
│   ├── audio/           TTS and speech recognition providers
│   ├── whiteboard/      Whiteboard model and drawing actions
│   ├── quiz/            Quiz runtime and grading
│   ├── interactive/     Deep Interactive Mode runtime
│   ├── pbl/             Project-based learning
│   ├── export/          PPTX, HTML, classroom ZIP exports
│   └── ...
├── packages/            Workspace packages (@openmaic/generation, renderer, editor, storage, ...)
├── skills/              Agent skills: 26 teaching skills, PBL, the OpenClaw skill
├── render-service/      Standalone FFmpeg/Chromium service for MP4 export
├── eval/                Model-quality evals
├── tests/               Unit tests (Vitest), mirroring lib/ and app/
├── e2e/                 Playwright tests
├── docs/                Team docs: who owns what, codebase map
├── scripts/             Build and maintenance scripts
└── .github/             CI, templates, CODEOWNERS
```

Where each target feature lives in the code is in [docs/CODEBASE.md](docs/CODEBASE.md).

---

## Team

| Person | Area | Issues |
| :--- | :--- | :--- |
| Vicky Patel (@TheVicky1) | Platform: CI, deploy, providers, chat apps | #11 to #15 |
| Abhinav Singh (@OfficialAbhinavSingh) | Learning engine: generation, agents, quizzes, demo | #16, #17, #18, #20 |
| Harshita Gupta (@CodedStars-hub) | Frontend: landing page, brand, upload flow, classroom UI, workbench, teaching skills, Deep Interactive Mode | #19, #21 to #25, #28 |
| @Viscous106 | Media: voice, whiteboard, PBL, exports | #26, #27, #29, #30 |

Ownership by folder is in [.github/CODEOWNERS](.github/CODEOWNERS) and [docs/TEAM.md](docs/TEAM.md).

---

## CI/CD & Quality Gates

Pull requests to `main` need 1 approval, resolved conversations, an up-to-date branch and squash merge. These checks must pass:

| Workflow | Trigger | What it checks |
| :--- | :--- | :--- |
| [CI](.github/workflows/ci.yml) | Push and PR to `main` | YAML, conflict markers, actionlint; Prettier, ESLint, `tsc`, i18n keys; unit tests in 4 shards; package tests; `next build`. All roll up into `CI Gate` |
| [PR Checks](.github/workflows/pr-checks.yml) | Pull requests | Conventional Commit PR title, diff size warning, conflict markers |
| [Security](.github/workflows/security.yml) | Push, PR, weekly | TruffleHog secret scan, CodeQL for workflows |
| [CD & Release](.github/workflows/cd.yml) | `v*.*.*` tags, manual | GitHub release, GHCR image, staging/production deploy |

Playwright end-to-end tests are not in CI yet: they need a full build, PostgreSQL and a browser download, about 20 minutes per run. Run `pnpm test:e2e` locally for UI changes.

---

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first PR. Coding agents also read [AGENTS.md](AGENTS.md). The short version:

1. Pick an issue assigned to you. Branch from `main` as `feat/<issue>-<slug>` or `fix/<issue>-<slug>`.
2. One issue per PR. Conventional Commit title. `Closes #<issue>` in the body.
3. Attach proof: test output, and screenshots or a short clip for anything a user can see.
4. Ask the owner of the area you touched for review (CODEOWNERS does this for you).

---

## Credits

Eureka is a fork of [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC), released under the MIT License. The upstream copyright notice is kept in [LICENSE](LICENSE), and [NOTICE](NOTICE) lists what we changed.

<div align="center">

[Back to top](#top)

</div>
