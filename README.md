<div id="top"></div>

<div align="center">

<img src="./public/brand/eureka-banner.png" alt="Eureka Banner" width="520" />

# EUREKA

**Built for Precision. Engineered for Speed.**  
*Collaborative software project with automated CI/CD, security scanning, and strict branch governance.*

<br />

[![CI](https://github.com/TheVicky1/Eureka/actions/workflows/ci.yml/badge.svg)](https://github.com/TheVicky1/Eureka/actions/workflows/ci.yml)
[![Security](https://github.com/TheVicky1/Eureka/actions/workflows/security.yml/badge.svg)](https://github.com/TheVicky1/Eureka/actions/workflows/security.yml)
[![CD & Release](https://github.com/TheVicky1/Eureka/actions/workflows/cd.yml/badge.svg)](https://github.com/TheVicky1/Eureka/actions/workflows/cd.yml)
[![Conventional Commits](https://img.shields.io/badge/Conventional_Commits-1.0.0-050505.svg?style=for-the-badge&logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-Automated-050505.svg?style=for-the-badge&logo=githubactions&logoColor=2088FF)](https://github.com/TheVicky1/Eureka/actions)

<br />

[About](#about) · [Getting Started](#getting-started) · [CI/CD & Quality Gates](#cicd--quality-gates) · [Repository Structure](#repository-structure) · [Contributing](#contributing) · [Contributors](#contributors)

</div>

---

<div align="center">
  <h2>About</h2>
</div>

**Eureka** is a collaborative engineering project built with a security-first, automation-driven foundation from day one. Every change to `main` passes through automated hygiene, stack-aware CI checks, secret scanning, workflow static analysis, and peer review before it can be merged.

### Core Engineering Principles

1. **Zero-Mistake Automation**: Every Pull Request is validated by `CI Gate`, `actionlint`, `TruffleHog`, and `CodeQL` before merge.
2. **Clean Linear History**: Enforced squash merges paired with [Conventional Commits](https://www.conventionalcommits.org/) keep `main` readable and release-ready.
3. **Stack-Aware CI**: Language pipelines (Node.js, Python, Go, Docker) activate automatically as soon as their respective project files are introduced.
4. **Security by Default**: Least-privilege `GITHUB_TOKEN` permissions, weekly dependency updates, and continuous secret & workflow scanning.

---

<div align="center">
  <h2>Getting Started</h2>
</div>

### Prerequisites

- **Git** installed and configured
- **GitHub CLI (`gh`)** *(optional, recommended for creating and tracking PRs)*

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/TheVicky1/Eureka.git
   cd Eureka
   ```

2. **Create a feature branch from `main`:**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature
   ```

3. **Commit using Conventional Commits:**
   ```bash
   git add .
   git commit -m "feat: describe your change"
   git push -u origin feat/your-feature
   ```

4. **Open a Pull Request** targeting `main` and fill out the PR checklist.

---

<div align="center">
  <h2>CI/CD & Quality Gates</h2>
</div>

All Pull Requests targeting `main` are protected by the **`Eureka - Protect Main`** branch ruleset (`1` required approval, conversation resolution, up-to-date branch enforcement, and squash-only merges).

| Workflow | Trigger | What It Verifies |
| :--- | :--- | :--- |
| [**CI**](.github/workflows/ci.yml) | Push & PR to `main` | YAML syntax, merge conflict markers, `actionlint` + `shellcheck`, and stack-aware Node.js / Python / Go / Docker checks via **`CI Gate`** |
| [**PR Checks**](.github/workflows/pr-checks.yml) | Pull Requests | Enforces **Conventional Commits** PR titles (`Conventional PR Title`) and checks diff size & conflict markers (`PR Size & Hygiene`) |
| [**Security**](.github/workflows/security.yml) | Push, PR & Weekly Cron | Scans git history for leaked credentials (**TruffleHog**) and analyzes workflows with **CodeQL (`actions`)** |
| [**CD & Release**](.github/workflows/cd.yml) | Semver tags (`v*.*.*`) & Manual | Generates GitHub Releases, builds/pushes GHCR container images (when `Dockerfile` is present), and targets `staging` / `production` environments |

---

<div align="center">
  <h2>Repository Structure</h2>
</div>

```text
Eureka/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml          # Structured bug report form
│   │   ├── feature_request.yml     # Structured feature request form
│   │   └── config.yml              # Issue template configuration
│   ├── workflows/
│   │   ├── ci.yml                  # Stack-aware CI + actionlint + CI Gate
│   │   ├── pr-checks.yml           # Conventional PR title & hygiene checks
│   │   ├── security.yml            # TruffleHog secret scan & CodeQL
│   │   └── cd.yml                  # Release & container/environment CD
│   ├── CODEOWNERS                  # Default code owners for reviews
│   ├── PULL_REQUEST_TEMPLATE.md    # Standardized PR checklist
│   └── dependabot.yml              # Automated weekly dependency updates
├── public/
│   └── brand/
│       └── eureka-banner.png       # Eureka README banner
└── README.md
```

---

<div align="center">
  <h2>Contributing</h2>
</div>

Direct pushes to `main` are blocked. Please follow this workflow:

1. Branch off `main` using a descriptive prefix (`feat/`, `fix/`, `docs/`, `ci/`, `refactor/`).
2. Keep PRs focused and use a **Conventional Commit** title (`feat:`, `fix:`, `docs:`, `ci:`, `chore:`, `refactor:`).
3. Ensure all required **GitHub Actions** checks pass (`CI Gate`, `Conventional PR Title`, `PR Size & Hygiene`, `Secret Scan (TruffleHog)`).
4. Resolve all review conversations before squash-merging.

---

<div align="center">
  <h2>Contributors</h2>
</div>

<div align="center">

[![Eureka Contributors](https://contrib.rocks/image?repo=TheVicky1/Eureka)](https://github.com/TheVicky1/Eureka/graphs/contributors)

</div>

---

<div align="center">

**Built with precision by the Eureka team.**

[⬆ Back to top](#top)

</div>
