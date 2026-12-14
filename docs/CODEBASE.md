# Codebase map

Where each target feature lives, so you (or your coding agent) can start in the right folder. Paths are from the repository root. When you move or add a major piece, update this file in the same PR.

## How a classroom is made

1. The home page (`app/page.tsx`, `app/classic-home.tsx`) takes a file or a topic and starts a generation run with `POST /api/generation-runs` (client: `lib/generation-run-client/api.ts`, routes: `app/api/generation-runs/`). External callers such as the OpenClaw skill use `POST /api/generate-classroom`, which starts the same kind of run (`lib/server/generate-classroom-job.ts`).
2. The run does material extraction (`lib/server/material-extraction/`, `lib/pdf/`), outline, then scenes, using the pipeline in `lib/server/generation/` and `packages/@openmaic/generation/`.
3. Scenes are stored through `packages/@openmaic/storage/` (PostgreSQL in every setup, see `DATABASE_URL`).
4. The classroom page (`app/classroom/`) plays the scenes on the stage (`components/stage/`, `components/scene-renderers/`). Agents speak through `lib/orchestration/` and `lib/audio/`, and draw through `lib/whiteboard/`.

## Features

| # | Feature | Start here | Also look at |
| --: | :--- | :--- | :--- |
| 1 | One-click generation | `lib/server/generation/run/`, `app/api/generation-runs/` | `lib/generation-run-client/`, `lib/server/generate-classroom-job.ts`, `lib/server/material-extraction/`, `lib/pdf/`, `lib/rag/`, `packages/@openmaic/generation/`, `lib/prompts/` |
| 2 | Multi-agent classroom | `lib/orchestration/registry/built-in.ts` (default roster) | `lib/orchestration/registry/agent-selection.ts`, `lib/orchestration/` (director), `components/agent/`, `components/roundtable/` |
| 3 | Whiteboard plus voice | `lib/whiteboard/`, `lib/audio/` | `components/whiteboard/`, `lib/audio/tts-providers.ts`, `lib/audio/asr-providers.ts`, `lib/audio/agent-voice.ts`, `app/api/transcription/`, `eval/whiteboard-layout/` |
| 4 | Deep Interactive Mode | `lib/interactive/` | `skills/agent-runtime/deep-interactive/`, `components/scene-renderers/interactive-renderer.tsx`, `components/scene-renderers/InteractiveIframeHost.tsx` |
| 5 | Project-Based Learning v3 | `lib/pbl/`, `app/pbl-v3/` | `lib/server/pbl-v3/`, `skills/pbl/`, `components/scene-renderers/pbl/`, `lib/sandbox/`, `app/api/pbl/` |
| 6 | Quizzes with AI grading | `lib/quiz/grading.ts`, `app/api/quiz-grade/` | `lib/quiz/runtime.ts`, `components/scene-renderers/quiz-view.tsx` |
| 7 | Agent workbench | `app/workbench/`, `components/workbench/` | `lib/workbench/`, `lib/server/agent-runtime/`, `lib/server/workbench-flag-deprecation.ts` |
| 8 | 26 teaching skills | `skills/agent-runtime/` (one folder per skill) | `lib/server/agent-runtime/`, `app/api/skills/` |
| 9 | Exports | `lib/export/` (PPTX, HTML, classroom ZIP) | `lib/video-export/`, `render-service/` (MP4), `app/api/export-video/`, `packages/pptxgenjs/` |
| 10 | Provider-neutral models | `lib/server/model-config/`, `openmaic.example.yml` | `lib/ai/`, `lib/server/provider-config.ts`, `lib/server/resolve-model.ts`, `lib/server/llm-fallback.ts`, `lib/model-settings/` |
| 11 | Chat-app integration | `skills/openmaic/SKILL.md` (OpenClaw skill) | `.github/scripts/publish-openmaic-skill.sh`, `app/api/generate-classroom/` |

## Shared building blocks

| Thing | Where |
| :--- | :--- |
| Brand name, logo, theme colour | `lib/brand/brand-config.ts` |
| UI text in every language | `lib/i18n/locales/*.json` (`en-US.json` is the source; `pnpm check:i18n-keys` keeps the rest in step) |
| Server-side fetch to user URLs | `lib/server/ssrf-guard.ts`, `lib/server/fetch-with-redirect-validation.ts` (always go through these) |
| Persistence and owner scoping | `packages/@openmaic/storage/`, `app/api/persistence/` |
| Health check | `app/api/health/` |
| Environment variables | `.env.example` (documented, one block per feature) |

## Tests

- Unit tests live in `tests/`, mirroring `lib/` and `app/` (for example `lib/quiz/grading.ts` is tested in `tests/quiz/`).
- Package tests live next to each package in `packages/@openmaic/*/test/`.
- End-to-end tests are in `e2e/` (Playwright).
- Model-quality evals are in `eval/` and need a provider key: `pnpm eval:whiteboard`, `pnpm eval:outline-language`, `pnpm eval:orchestration:answering`, `pnpm eval:orchestration:answer-content`.
