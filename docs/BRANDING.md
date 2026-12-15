# Eureka application identity

Issue: [#22](https://github.com/TheVicky1/Eureka/issues/22).

## Shared identity and artwork

`lib/brand/brand-config.ts` is the default application identity. React chrome
reads it through `useBrand()`. The application uses the supplied
`public/brand/eureka-banner.png` wordmark and `public/android-chrome-192x192.png`
mark. The original artwork is preserved. CSS adapts the transparent white
wordmark to light/dark surfaces and crops its transparent padding for compact
chrome. The mark has its own black background.

Next's `app/favicon.ico` and `app/apple-icon.png` match the supplied public
Eureka icons. `public/site.webmanifest` points to the supplied Android icons.
The Open Graph image uses the original wordmark on a dark background.

## Colour and type

`app/globals.css` defines the semantic palette and a `brand-*` shade ramp for
existing utility-based controls. The workbench's scoped `--ws-*` tokens use
the same identity. Success, warning, error, agent identity, and authored slide
colours retain their meanings.

| Role | Value |
| --- | --- |
| Paper | `#F7F5EF` |
| Primary blue | `#3155E7` |
| Deep blue | `#2443C9` |
| Ink | `#14162A` |
| Muted text | `#5D6175` |
| Tint | `#E9EDFD` |
| Dark background | `#0D1117` |

Dark primary controls use a lighter blue with a dark foreground. Do not put
white text on that light-blue background. Prefer semantic tokens in new UI.

Geist and Geist Mono are loaded by the existing `geist` package through
`next/font/local`. Gelasio is loaded through `next/font/local` from
`public/fonts/gelasio/`, including its SIL Open Font License. Builds do not
download fonts. `font-display` is available for display headings; UI uses
Geist and code uses Geist Mono. Inter and the other slide-picker fonts remain
registered so persisted slide content keeps its selected typography.

## Product copy and compatibility

Product copy is maintained in all twelve locale JSON files, the workbench's
English/Chinese map, and its ten additional locale overlays. Translation
keys and interpolation placeholders are preserved. `brand.attribution`
provides the explicit OpenMAIC (MIT) credit in the home footer and About.
`LICENSE` and `NOTICE` retain upstream attribution.

Package names, environment variables, cookies, storage keys, protocol fields,
skill IDs, and the real `openmaic.yml` filename remain compatible. A literal
case-insensitive search for `openmaic` will therefore still find technical
configuration instructions and attribution. These are intentional exceptions
to the issue's text-search acceptance criterion.

The supplied upstream guide includes OpenMAIC-branded recorded narration and
screenshots. The root shell extension disables automatically seeding that
guide for new libraries, using the existing supported opt-out. It does not
modify or delete existing owner courses. A future Eureka tutorial can be
supplied through the same extension.

## Shared ownership

The repository link and cached stars now target `TheVicky1/Eureka`. Platform
review is needed for `lib/workbench/shell-links.ts`, `lib/server/github-stars.ts`,
and the narrow display-name
changes in `lib/server/chatgpt-plan/{oauth,route}.ts` (Vicky).

The PBL workspace mark, achievement image, and image download name use Eureka.
Media review is needed for `components/scene-renderers/pbl/v2/workspace.tsx`,
`components/scene-renderers/pbl/v3/report-share-dialog.tsx`, and
`lib/pbl/v3/report-share-image.ts` (Viscous106).

Full PPTX/HTML/MP4 export branding is tracked by #30. Teaching-skill body text
is tracked by #19; the external chat-app skill adaptation is tracked by #15.
These consumers can use the assets and palette above without changing internal
OpenMAIC formats or identifiers.

## Verification

`tests/lib/brand/product-copy.test.ts` audits every locale and workbench overlay,
permits only attribution and the real configuration filename, and checks the
served icon sources. Existing GitHub tests verify the repository target and
failure/cache behaviour. Existing canvas/share-image tests cover compatibility
fallbacks. Existing picker tests protect persisted slide fonts.

`e2e/tests/eureka-brand.spec.ts` checks home/workbench, settings, a server-persisted
classroom, fonts, logos, browser metadata and the generated social image at
390px and 1440px in both themes. Run once with the classic entry, then with
`EUREKA_WORKBENCH_E2E=true` against a server built/started with
`NEXT_PUBLIC_WORKBENCH_ENABLED=true` and `OPENMAIC_AGENT_RUNTIME_ENABLED=true`.
Both runs need PostgreSQL. Screenshots are written to ignored
`e2e/screenshots/22-*` paths for PR evidence, not committed into the repository.


## Issue #22 verification record

Verified on Node 22.24.0 with an isolated PostgreSQL database and no real model
credentials. The browser uses the installed Chrome through a temporary local
Playwright configuration; the repository's normal Chromium configuration is
unchanged.

| Check | Result |
| --- | --- |
| `pnpm check` | Passed |
| `pnpm lint` | Passed: 0 errors, 19 existing warnings |
| `pnpm exec tsc --noEmit` | Passed |
| `pnpm check:i18n-keys` | Passed: all 12 locales |
| `pnpm build` | Passed, including standalone packaging and social-image generation |
| Classic entry, final production build | 7 browser tests passed |
| Workbench entry, both workbench gates enabled | 7 browser tests passed |
| Branding/fallback regression recheck | 11 files, 133 tests passed |
| OAuth sessions against PostgreSQL and a local test issuer | 19 tests passed |

The broad unit run completed with 17,431 passing tests, 978 skipped tests,
seven failed tests and two worker-start failures. The affected files were
rechecked after restoring generated workspace artifacts, with serial workers
and time for cold route imports: all passed. The two remaining files were
also checked against the unchanged import baseline and passed. This records
the broad run and focused reruns separately; it does not claim a subsequent
single green full-suite run.

Browser proof covers the home/workbench at 390px and 1440px in both themes,
settings, About and upstream attribution, onboarding, actual server-persisted
classroom content, local font loading, repository links, icons, the manifest,
Open Graph PNG output, and both themes of the access-code gate. The gate's
status is simulated for its display checks; authentication semantics are
unchanged. Page errors are asserted absent in the main UI flows.

Screenshots remain under `e2e/screenshots/22-*` for review and eventual PR
upload. Build caches were cleared after verification to recover host disk
space; no application data or user configuration was removed. No PR was
opened as part of implementation.
