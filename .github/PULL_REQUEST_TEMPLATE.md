## Summary

<!-- What does this PR change, and why? Two or three sentences. -->

Closes #

## Type of change

- [ ] `feat`: new feature
- [ ] `fix`: bug fix
- [ ] `refactor`: no behaviour change
- [ ] `docs`: documentation
- [ ] `ci`: CI/CD or build
- [ ] `chore`: maintenance or dependencies

## Proof

<!--
Show that it works. Pick what fits:
- test output (paste the summary lines)
- screenshots or a short clip of the running app (whole page, not a crop)
- for generation/agent/prompt changes: output from a real model run, with the "before" next to it
-->

## Checks run locally

- [ ] `pnpm check` (Prettier)
- [ ] `pnpm lint`
- [ ] `npx tsc --noEmit`
- [ ] `pnpm check:i18n-keys`
- [ ] `pnpm test` (or the tests for the area changed: `pnpm exec vitest run tests/<area>`)

## Checklist

- [ ] PR title is a Conventional Commit (for example `feat(quiz): explain wrong answers`)
- [ ] One issue only; anything else found is filed as a new issue
- [ ] No secrets, keys or debug output
- [ ] New UI text goes through i18n; new env vars are documented in `.env.example`
- [ ] Docs updated if behaviour or file locations changed (`docs/CODEBASE.md`, README)
