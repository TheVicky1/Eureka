<h1 align="center">Eureka</h1>

<p align="center">
  Collaborative project repository with automated CI/CD, security scanning, and branch protection.
</p>

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/TheVicky1/Eureka.git
   cd Eureka
   ```
2. Create a new branch from `main` before making changes:
   ```bash
   git checkout -b feat/your-feature
   ```
3. Open a Pull Request targeting `main` using a [Conventional Commit](https://www.conventionalcommits.org/) title (e.g., `feat: add initial module`).

## CI/CD & Repository Checks

Every Pull Request to `main` automatically runs:
- **CI Gate** — YAML/repo hygiene and stack-aware build, lint, and test checks
- **Conventional PR Title** — Enforces clean, squash-ready PR titles
- **PR Size & Hygiene** — Checks diff size and merge conflict markers
- **Secret Scan (TruffleHog)** — Scans commits for accidentally leaked credentials
