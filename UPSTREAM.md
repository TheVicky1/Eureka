# Upstream

Eureka is a fork of [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC).

| | |
| :--- | :--- |
| Upstream repository | https://github.com/THU-MAIC/OpenMAIC |
| Imported version | `v1.6.1` (released 2026-12-04) |
| Imported commit | `0ec55e460d43a5d01d46735962ba140c31c108e2` |
| License | MIT, see [LICENSE](LICENSE) |

The import commit on `main` is an unmodified copy of that tag. Every Eureka change comes in later commits, so `git diff <import commit> HEAD` shows exactly what we changed.

## Left out of the import

These upstream files are not in this repository. Nothing in the app imports them.

- `assets/`: GIFs and screenshots used only by the upstream README (85 MB)
- `community/`: links to upstream community groups
- `README.md`, `README-zh.md`: replaced by our [README](README.md)
- `CHANGELOG.md`, `MAINTAINING.md`: upstream release history and release process
- `.github/` except `actions/setup-workspace` and the OpenClaw skill publish scripts: upstream bots, triage and release workflows. Our CI is in [.github/workflows](.github/workflows).

Tests that asserted the contents of those upstream workflows were removed with them (`tests/workflows/app-pg-contract`, `ci-video-export-contract`, `publish-packages-workflow`, `tests/ci/check-clawhub-version`).

## Pulling an upstream fix

```bash
git remote add upstream https://github.com/THU-MAIC/OpenMAIC.git
git fetch upstream --tags

# See what changed upstream since our import
git log --oneline v1.6.1..upstream/main

# Bring one fix in on its own branch
git checkout -b fix/upstream-<topic> main
git cherry-pick <upstream sha>
```

Cherry-pick single fixes. Do not merge `upstream/main` wholesale: upstream moves fast and touches files we have changed (brand, roster, home page). If a cherry-pick conflicts in a file we own, keep our version and port the fix by hand.

When we move to a new upstream release, update the table above in the same PR.
