# Team and ownership

Four people, four areas. Each area has one owner who reviews changes to it and decides when something is done. You can change code outside your area, but ask its owner for review (CODEOWNERS requests it for you).

The plan, priorities and the feature-to-issue table are in the tracking issue [#31](https://github.com/TheVicky1/Eureka/issues/31).

## Areas

### Platform: Vicky Patel (@TheVicky1)

CI, deploys, model providers, chat-app integration, and anything not listed under another owner.

| Issue | What | Priority |
| :--- | :--- | :--- |
| [#11](https://github.com/TheVicky1/Eureka/issues/11) | Initialize Eureka platform codebase | P0 |
| [#12](https://github.com/TheVicky1/Eureka/issues/12) | CI for the pnpm/Next.js app | P0 |
| [#13](https://github.com/TheVicky1/Eureka/issues/13) | Provider-neutral models (feature 10) | P1 |
| [#14](https://github.com/TheVicky1/Eureka/issues/14) | Staging and production deploy | P1 |
| [#15](https://github.com/TheVicky1/Eureka/issues/15) | Chat apps: OpenClaw, Telegram, Slack (feature 11) | P1 |

Paths: `.github/`, `Dockerfile`, `docker-compose*.yml`, `.env.example`, `eureka.example.yml`, `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `lib/ai/`, `lib/server/model-config/`, `skills/eureka/`.

### Learning engine: Abhinav Singh (@OfficialAbhinavSingh)

Lesson generation, the agent roster, quizzes, evals and the demo.

| Issue | What | Priority |
| :--- | :--- | :--- |
| [#16](https://github.com/TheVicky1/Eureka/issues/16) | One-click generation, grounded in the notes (feature 1) | P0 |
| [#17](https://github.com/TheVicky1/Eureka/issues/17) | Teacher, Questioner, Challenger roster (feature 2) | P0 |
| [#18](https://github.com/TheVicky1/Eureka/issues/18) | Quizzes with AI grading (feature 6) | P1 |
| [#20](https://github.com/TheVicky1/Eureka/issues/20) | Demo classrooms, judge script, evals | P1 |

Paths: `lib/server/generation/`, `lib/server/generate-classroom-job.ts`, `lib/server/material-extraction/`, `lib/pdf/`, `lib/rag/`, `lib/prompts/`, `packages/@eureka/generation/`, `lib/orchestration/`, `lib/quiz/`, `app/api/quiz-grade/`, `lib/server/agent-runtime/`, `eval/`.

### Frontend: Harshita Gupta (@CodedStars-hub)

Landing page, brand, the upload flow, the classroom UI, the workbench, the teaching-skill picker and Deep Interactive Mode.

| Issue | What | Priority |
| :--- | :--- | :--- |
| [#21](https://github.com/TheVicky1/Eureka/issues/21) | Landing page at `/`, app moves to `/learn` | P0 |
| [#22](https://github.com/TheVicky1/Eureka/issues/22) | Apply Eureka brand identity & UI polish | P0 |
| [#23](https://github.com/TheVicky1/Eureka/issues/23) | One-click upload flow and progress screen | P1 |
| [#24](https://github.com/TheVicky1/Eureka/issues/24) | Classroom UI polish and mobile | P1 |
| [#25](https://github.com/TheVicky1/Eureka/issues/25) | Agent workbench (feature 7) | P1 |
| [#19](https://github.com/TheVicky1/Eureka/issues/19) | 26 teaching skills (feature 8) | P1 |
| [#28](https://github.com/TheVicky1/Eureka/issues/28) | Deep Interactive Mode (feature 4) | P1 |

Paths: `app/page.tsx`, `app/classic-home.tsx`, `app/globals.css`, `app/classroom/`, `app/workbench/`, `components/`, `lib/brand/`, `lib/i18n/`, `public/`, `skills/agent-runtime/`, `app/api/skills/`, `lib/interactive/`.

### Media: @Viscous106

Voice, whiteboard, project-based learning and exports.

| Issue | What | Priority |
| :--- | :--- | :--- |
| [#26](https://github.com/TheVicky1/Eureka/issues/26) | Voice per agent, with interruptions (feature 3) | P0 |
| [#27](https://github.com/TheVicky1/Eureka/issues/27) | Whiteboard quality and sync (feature 3) | P1 |
| [#29](https://github.com/TheVicky1/Eureka/issues/29) | PBL v3, projects checked by real tests (feature 5) | P1 |
| [#30](https://github.com/TheVicky1/Eureka/issues/30) | Exports in every format (feature 9) | P1 |

Paths: `lib/audio/`, `lib/whiteboard/`, `components/whiteboard/`, `skills/pbl/`, `lib/pbl/`, `lib/server/pbl-v3/`, `app/pbl-v3/`, `components/scene-renderers/pbl/`, `lib/sandbox/`, `lib/export/`, `lib/video-export/`, `render-service/`.

## Shared seams

Some work crosses two areas. Agree the contract in the issue thread before either side builds on it.

| Seam | Between | What to agree |
| :--- | :--- | :--- |
| Upload request | Abhinav (#16) and Harshita (#23) | Fields the upload screen sends to `POST /api/generation-runs` (`lib/generation-run-client/api.ts`), and the run events it reads back |
| Source references | Abhinav (#16) and Harshita (#24) | How a scene carries "from your notes, p. 4-6" and where the UI shows it |
| Agent voices and avatars | Abhinav (#17), Viscous106 (#26) and Harshita (#24) | One voice and one avatar per roster agent |
| Teaching approach picker | Harshita (#19, #23) and Abhinav (#16) | The option the generation request takes, and how the chosen skill reaches generation |
| Brand in exports | Harshita (#22) and Viscous106 (#30) | Logo, colours and name used in PPTX, HTML and video exports |
| Interactive scenes in exports | Harshita (#28) and Viscous106 (#30) | How a Deep Interactive scene appears in HTML and video exports |
| Model settings | Vicky (#13) and everyone | Which slots the demo uses and which keys the server holds |

## Working agreements

- `main` is always runnable. Nothing merges with a red `CI Gate`.
- One issue per PR. If you find more work, open a new issue and link it.
- Every PR shows proof that it works: test output, plus screenshots or a short clip for anything a user can see.
- Review within a day. If you are blocked on someone, say so in the issue and tag them.
- Do not commit secrets. Keys live in `.env.local`, which git ignores.
