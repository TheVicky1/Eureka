import type { Metadata, Viewport } from 'next';
import { AdaptiveProvider } from '@/lib/adaptive/adaptive-provider';
import { identifyRequestDevice } from '@/lib/adaptive/request-device';
import { cookies, headers } from 'next/headers';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import localFont from 'next/font/local';
import { metadataBaseFor } from '@/lib/brand/metadata';
import { DEFAULT_BRAND } from '@/lib/brand/brand-config';
import './globals.css';
import '@eureka/renderer/fonts.css';
import 'animate.css';
import 'katex/dist/katex.min.css';
import { ThemeProvider } from '@/lib/hooks/use-theme';
import { I18nProvider } from '@/lib/hooks/use-i18n';
import { Toaster } from '@/components/ui/sonner';
import { AgentRegistryInit } from '@/components/agent-registry-init';
import { ModelSettingsInit } from '@/components/model-settings-init';
import { StorageHealthNotice } from '@/components/storage-health-notice';
import { AccessCodeGuard } from '@/components/access-code-guard';
import { WorkbenchShellExtensionsProvider } from '@/lib/workbench/shell-extensions';
import { loadLocaleResource } from '@/lib/i18n/load-resource';
import { LOCALE_COOKIE, resolveRequestLocale } from '@/lib/i18n/resolve-locale';

// Keep Inter available for persisted slide content and the editor's font picker.
// Application chrome uses Geist through the semantic font tokens.
import '@fontsource-variable/inter';
// Every font the slide font picker offers, by the names it writes (see configs/font.ts),
// on every page: a slide renders its picked font outside the editor too.
import './slide-fonts';

// Chalk lettering for the workbench's board theme (see the README beside the file).
const chalk = localFont({
  src: '../public/fonts/caveat/Caveat-Variable.ttf',
  variable: '--font-chalk',
  weight: '400 700',
  display: 'swap',
  preload: false,
  fallback: ['Georgia', 'serif'],
});

const gelasio = localFont({
  src: '../public/fonts/gelasio/Gelasio-Variable.ttf',
  variable: '--font-gelasio',
  weight: '400 700',
  display: 'swap',
  preload: false,
  fallback: ['Georgia', 'serif'],
});

/**
 * Applies the dark theme before the first paint. `ThemeProvider` resolves the
 * theme (the `theme` key in localStorage, else the system preference) only
 * once the page's scripts run, so a server-rendered page would otherwise be
 * painted light and flip to dark afterwards. Keep in step with
 * `lib/hooks/use-theme.tsx`.
 */
const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

// Keep the browser's default cutout avoidance: full-screen routes such as
// classroom do not yet pad their controls for edge-to-edge rendering.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: DEFAULT_BRAND.themeColor },
    { media: '(prefers-color-scheme: dark)', color: '#0D1117' },
  ],
};

const metadata: Metadata = {
  title: { default: DEFAULT_BRAND.productName, template: `%s | ${DEFAULT_BRAND.productName}` },
  applicationName: DEFAULT_BRAND.productName,
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: DEFAULT_BRAND.productName,
    title: 'Eureka — Upload your notes. Get a live class.',
    description: 'Turn your notes into an interactive classroom with AI teachers and classmates.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  description:
    'Eureka turns your notes into a live, interactive classroom with AI teachers, classmates, quizzes and hands-on learning.',
};

export async function generateMetadata(): Promise<Metadata> {
  return { ...metadata, metadataBase: metadataBaseFor(await headers()) };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The client hydrates with this same locale and bundle instead of detecting
  // its own, so the first render matches the server's HTML.
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const locale = resolveRequestLocale({
    cookie: cookieStore.get(LOCALE_COOKIE)?.value,
    acceptLanguage: headerStore.get('accept-language'),
  });
  const resources = await loadLocaleResource(locale);
  const { initialMobileLayout } = identifyRequestDevice(headerStore.get('user-agent'));

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} ${gelasio.variable} ${chalk.variable} antialiased`}
        suppressHydrationWarning
      >
        <AdaptiveProvider initialMobileLayout={initialMobileLayout}>
          <ThemeProvider>
            <I18nProvider initialLocale={locale} initialResources={resources}>
              <ModelSettingsInit />
              <AgentRegistryInit />
              {/* The workspace shell's host extension slots, empty upstream. A
                  deployment that adds rail entries, account menu items or an
                  account summary provides them here (see
                  `lib/workbench/shell-extensions.tsx`). */}
              {/* The bundled upstream tutorial carries another product's screenshots and
                  recorded narration. Do not seed it into new Eureka libraries. Existing
                  owner courses remain untouched. */}
              <WorkbenchShellExtensionsProvider value={{ guideCourse: false }}>
                <AccessCodeGuard>{children}</AccessCodeGuard>
              </WorkbenchShellExtensionsProvider>
              <Toaster position="top-center" />
              {/* After the Toaster: this one raises a toast on mount when
                persistence is already broken, and a toast raised before its
                host exists has nowhere to go. */}
              <StorageHealthNotice />
            </I18nProvider>
          </ThemeProvider>
        </AdaptiveProvider>
      </body>
    </html>
  );
}
