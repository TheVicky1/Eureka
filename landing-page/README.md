# Eureka — The Timeless Classroom Landing Page

Dedicated marketing website module for Eureka, isolated from the core application.

## Architecture

```
landing-page/
└── src/
    ├── components/
    │   ├── layout/       # Architectural navigation bar & academic footer
    │   ├── sections/     # 11 ordered editorial & chalkboard sections
    │   └── decorative/   # Restrained chalk line illustrations & academic sketches
    ├── styles/           # Scoped design tokens (tokens.css) & material styles (landing.css)
    └── lib/              # Verified product copy & route definitions
```

## Integration Strategy

- **Zero framework duplication:** Reuses the root Next.js 16 + React 19 + Tailwind CSS + Lucide installation via TypeScript path mapping (`@/landing-page/src/...`).
- **Isolated styling:** Every CSS variable and rule is scoped under `.eureka-classroom-root` so no styles affect `/`, `/classroom`, or `/workspace`.
- **Static assets:** Served directly from `public/landing-assets/` (`classroom/`, `illustrations/`, `product/`, `textures/`).
- **Independent preview:** Mounted at `/landing-preview` (`app/landing-preview/`) for independent visual and responsive verification before replacing the root entry point.
- **Legitimate application routes:** Primary CTAs connect directly to the app at `/` (`APP_HREF` in `src/lib/routes.ts`) and `https://github.com/TheVicky1/Eureka`.

## Development Commands

From the repository root:

```bash
pnpm dev                # Preview at http://localhost:3000/landing-preview
pnpm check              # Prettier check
pnpm lint               # ESLint
pnpm exec tsc --noEmit  # TypeScript check
pnpm build              # Production build
```
