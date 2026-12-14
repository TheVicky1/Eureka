# Security Policy

## Supported versions

Only the current `main` branch and the latest deployment are supported.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Report it through a [private security advisory](https://github.com/TheVicky1/Eureka/security/advisories/new) on this repository, or message one of the maintainers directly (see [docs/TEAM.md](docs/TEAM.md)). Include:

- what is affected (route, page or file)
- steps to reproduce, or a proof of concept
- what an attacker could do with it

We will confirm receipt within two days and tell you what we plan to do.

## Upstream issues

Eureka is a fork of [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC). If the problem is also in upstream OpenMAIC, report it to them through [their security advisories](https://github.com/THU-MAIC/OpenMAIC/security/advisories/new) as well, and tell us so we can pull in their fix.

## Secrets

Keys and passwords belong in `.env.local`, which git ignores. Every push and pull request is scanned for leaked secrets. If you commit a key by mistake, revoke it with the provider right away. Removing the commit is not enough.
