# Contributing to Eureka

Eureka is built by a team of four for CodeBuild 2.0. This file is how we work together. Setup steps are in the [README](README.md#getting-started), who owns what is in [docs/TEAM.md](docs/TEAM.md), and where things live is in [docs/CODEBASE.md](docs/CODEBASE.md).

## The flow

1. **Pick an issue.** Work from an issue assigned to you. If you find work that has no issue, open one first and link it from the tracking issue [#31](https://github.com/TheVicky1/Eureka/issues/31).
2. **Branch from `main`.**
   ```bash
   git checkout main && git pull
   git checkout -b feat/16-grounded-generation
   ```
   Name: `<type>/<issue>-<short-slug>`, where type is `feat`, `fix`, `docs`, `ci`, `chore`, `refactor` or `test`.
3. **Commit in small steps** with [Conventional Commits](https://www.conventionalcommits.org/): `feat(quiz): explain wrong answers`. Scope is optional.
4. **Run the checks** (below) before you push.
5. **Open a PR** against `main`. Fill in the template, including the proof section. Open it as a draft while it is still changing.
6. **Get one approval.** CODEOWNERS asks the owner of every area you touched. Resolve every review thread, with a reply, before merging.
7. **Squash merge.** The PR title becomes the commit on `main`, so keep it a clean Conventional Commit.

A PR that depends on another open PR can be based on that PR's branch. Say so at the top of the description, and retarget it to `main` once the first one merges.

## Checks to run before pushing

```bash
pnpm format            # Prettier, writes fixes
pnpm lint              # ESLint
npx tsc --noEmit       # types
pnpm check:i18n-keys   # every locale has the same keys
pnpm test              # unit tests, or `pnpm exec vitest run tests/<area>` for your area
```

CI runs all of these plus a production build. If `tsc` or `next build` runs out of memory locally, use `NODE_OPTIONS=--max-old-space-size=6144`.

## What a good PR has

- **One issue.** `Closes #<issue>` in the description. Unrelated fixes go in their own PR.
- **Proof that it works.** Test output for logic changes. Screenshots or a short screen recording for anything a user can see, showing the whole page rather than a crop. For generation, prompt or agent changes, output from a real model run, with the "before" next to it when you claim an improvement. Upload media in the PR description, not into the repo.
- **Tests** for new logic, next to the existing ones in `tests/<area>/`.
- **No secrets.** Keys go in `.env.local`, which git ignores. The secret scan blocks the PR otherwise.
- **UI text through i18n.** Add new strings to `lib/i18n/locales/en-US.json` and the other locales; do not hardcode them in components.
- **New environment variables documented** in `.env.example` in the same PR: what it does, whether it is optional, and a safe default.

## Code rules worth knowing

These come from upstream and keep the app working for every user:

- **Fix model behaviour at the prompt or schema** rather than patching model output in code afterwards.
- **Keep learner input separate from instructions.** Anything a learner types goes into prompts clearly delimited, never as instructions.
- **Stay provider-neutral.** Shared code never hard-codes one model vendor; vendor-specific behaviour stays in that provider's module.
- **Scope data to its owner.** Reads and writes of courses, sessions and settings stay within the requesting owner.
- **Storage changes must work on an existing database.** Schema changes in `packages/@openmaic/storage` need a migration, not a reset.
- **Server-side requests to user URLs go through the URL guard** (`lib/server/ssrf-guard.ts`).

The full review rules are in [AGENTS.md](AGENTS.md).

## Coding agents

Using a coding agent is fine. Point it at the issue, [AGENTS.md](AGENTS.md) and [docs/CODEBASE.md](docs/CODEBASE.md). You are responsible for what it writes: read the diff, run the checks and attach the proof yourself before asking for review.

## Upstream

Eureka is a fork of OpenMAIC v1.6.1. To bring in an upstream fix, follow [UPSTREAM.md](UPSTREAM.md). Do not edit the vendored packages under `packages/` unless the issue calls for it.

## Bugs and security

- Bugs: open an issue with the Bug Report template. Include steps, expected vs. actual, and logs or a screenshot.
- Security problems: do not open a public issue. Use [a private security advisory](https://github.com/TheVicky1/Eureka/security/advisories/new) or message the team directly. See [SECURITY.md](SECURITY.md).

## License

By contributing you agree that your work is released under the [MIT License](LICENSE), like the upstream project.
