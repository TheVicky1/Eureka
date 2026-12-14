# Agent Guidance

Guidance for coding agents working in this repository, and for anyone reviewing a pull request. The team workflow is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Eureka context

- Eureka is a fork of OpenMAIC v1.6.1 ([UPSTREAM.md](UPSTREAM.md)). Code, package names and env vars still say `openmaic`; the product name shown to users is Eureka.
- Four owners split the code by area ([docs/TEAM.md](docs/TEAM.md), [.github/CODEOWNERS](.github/CODEOWNERS)). Stay inside the issue you were given. If the change needs another area, name the files and the owner in the PR instead of rewriting their code.
- Find code by feature in [docs/CODEBASE.md](docs/CODEBASE.md) before searching blind.
- Use Node 22 (`.nvmrc`) and pnpm. Node 25+ breaks the jsdom unit tests.
- Before opening a PR run `pnpm check`, `pnpm lint`, `npx tsc --noEmit`, `pnpm check:i18n-keys` and the tests for the area you changed, and put the results in the PR's proof section. User-visible changes also need screenshots from the running app.
- PR title: Conventional Commit. Body: `Closes #<issue>`. One issue per PR.
- Never commit `.env.local`, `openmaic.yml` with real keys, or any other secret.

## Code Review Rules

### Severity

- P1 requires both a reachable path under normal operation and a material runtime consequence: user-visible breakage, data loss, data exposed across owners, an authentication or access-control bypass, a storage migration that fails on an existing database, a published package that ships broken, or a leaked secret.
- Do not report extreme-scale assumptions or narrow race windows whose worst case is minor or cleared by a reload (at most low-priority, never P1).
- Inaccuracies that only affect documentation, comments, skill text or the PR description are at most P2. Do not report wording that cannot cause a failure or a wrong action.
- Do not report pure style, naming or readability preferences.

### Context and scope

- Read the PR description before reviewing. Do not raise an issue the description already accounts for (handled in another PR or issue, or a deliberate trade-off with its reason) unless you can show that explanation is wrong.
- Before reporting, verify the mount point, guards, effective configuration, and protocol signals in the current commit. Do not report paths that are unreachable under the current code or unobservable in the protocol.
- When the PR description documents a best-effort heuristic, known limitation, or deliberate removal, do not file repeated edge cases of the same class or ask to add back removed UI.
- Do not raise again an issue whose thread already has a reply explaining why it stays.
- When reviewing new commits, report only problems introduced or exposed by the new or changed code. Do not add edge cases on code the push did not touch.
- Do not report pre-existing behavior that the PR does not change.
- When successive findings share one design cause, raise the root cause once and consider narrowing scope or simplifying the approach instead of patching each edge case.
- When a fix needs changes outside the PR (callers, documentation, other packages), name the file paths.

### Focus areas

- Owner scoping: reads and writes of courses, sessions, materials and settings stay within the requesting owner.
- Storage schema changes (`packages/@openmaic/storage`): compatible with databases that are already deployed.
- Workspace packages (`packages/@openmaic/*`): other packages and the app build against them, so a change to their exported behavior needs its callers updated in the same PR.
- Provider neutrality: shared layers do not hard-code a specific model or service vendor; vendor-specific behavior stays in that provider's module.
- Prompt and schema first: fix generation or model behavior at the prompt or schema boundary instead of heuristic output patching or rigid code gates; validate deterministic prerequisites upfront rather than building complex mid-run recovery.
- Runtime and prompt hygiene: delimit authoritative runtime state from learner input, keep feature-specific rules out of global prompts, and keep docs or UI copy aligned when scope changes.
- Server-side requests to user-supplied URLs go through the existing URL guard.
