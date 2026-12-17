'use client';

/**
 * The workspace's resting surface: the chalk-lettered product lockup,
 * editorial tagline, sculpted Liquid Glass composer, quick classroom starters,
 * and any host feed.
 */

import { useCallback, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useI18n } from '@/lib/hooks/use-i18n';
import { useWorkbenchShellExtensions } from '@/lib/workbench/shell-extensions';
import { useBrand, useIsDesktop } from '@/lib/brand/brand-context';
import { nextPromptSeedKey } from '@/lib/workbench/prompt-seed';
import { ProLaunchPanel, type PromptSeed } from '@/components/workbench/ProLaunchPanel';
import type { CourseMentionSource } from '@/lib/workbench/course-mention';
import type { MaterialSeed } from '@/components/workbench/compose-extras';
import { ChalkWordmark } from './ChalkFilters';

const STARTER_KEYS = ['sky', 'interest', 'teach'] as const;

export function WorkspaceHome({
  composerReset,
  courseOptions,
  onOpenSession,
  onOpenSessionAfterLeaving,
  materialSeed,
  onMaterialSeedConsumed,
  promptSeed,
  onPromptSeedConsumed,
}: {
  readonly composerReset: number;
  readonly courseOptions: readonly CourseMentionSource[];
  readonly onOpenSession: (sessionId: string) => void;
  readonly onOpenSessionAfterLeaving: (sessionId: string) => void;
  readonly materialSeed?: MaterialSeed | null;
  readonly onMaterialSeedConsumed?: (key: number) => void;
  readonly promptSeed?: PromptSeed | null;
  readonly onPromptSeedConsumed?: (key: number) => void;
}) {
  const { t } = useI18n();
  const brand = useBrand();
  const isDesktop = useIsDesktop();
  const { homeSection } = useWorkbenchShellExtensions();
  const [starterSeed, setStarterSeed] = useState<PromptSeed | null>(null);

  const activeSeed = promptSeed ?? starterSeed;
  const handleSeedConsumed = useCallback(
    (key: number) => {
      setStarterSeed((current) => (current?.key === key ? null : current));
      onPromptSeedConsumed?.(key);
    },
    [onPromptSeedConsumed],
  );

  return (
    <main
      data-testid="pro-workspace-home"
      aria-label={t('workspace.homeAria')}
      className="ws-canvas relative flex min-w-0 flex-1 flex-col overflow-y-auto"
    >
      <div className="relative z-[1] mx-auto w-full max-w-[980px] px-5 pb-24 sm:px-8 lg:px-10">
        <section
          className="ws-home-first relative mx-auto w-full max-w-[760px]"
          data-testid="pro-workspace-first-screen"
        >
          {/* Beat one: Bright Chalk wordmark + editorial Gelasio serif tagline. */}
          <div className="ws-enter ws-d1 flex flex-col items-center text-center">
            <div className="relative w-fit" data-testid="pro-workspace-hero-lockup">
              <ChalkWordmark
                variant="hero"
                label={brand.productName}
                testId="pro-workspace-hero-logo"
                className="ws-only-board"
              />
              {isDesktop && !brand.logoHasWordmark ? (
                <div className="ws-hide-on-board flex items-center gap-3">
                  <img src={brand.markSrc} alt={brand.productName} className="size-11 md:size-14" />
                  <span
                    className="text-xl font-semibold tracking-tight md:text-2xl"
                    style={{ color: brand.themeColor }}
                  >
                    {brand.productName}
                  </span>
                </div>
              ) : (
                <img
                  src={brand.logoSrc}
                  alt={brand.productName}
                  className="ws-hero-logo ws-wordmark ws-hide-on-board"
                />
              )}
            </div>

            <div className="mt-2.5 flex flex-col items-center justify-center">
              <p className="ws-tagline text-center" data-testid="pro-workspace-hero-tagline">
                {t('home.slogan')}
              </p>
              <div className="ws-brass-ornament" aria-hidden="true">
                <span className="ws-brass-ornament-line" />
              </div>
            </div>
          </div>

          {/* Beat two: Liquid Glass composer + frosted starter chips. */}
          <div className="ws-home-composer ws-liquid-stage ws-enter ws-d2 mt-8">
            <ProLaunchPanel
              autoFocus
              focusSignal={composerReset}
              variant="workspace"
              courseOptions={courseOptions}
              onSessionCreated={onOpenSession}
              onSessionCreatedAfterLeaving={onOpenSessionAfterLeaving}
              materialSeed={materialSeed}
              onMaterialSeedConsumed={onMaterialSeedConsumed}
              promptSeed={activeSeed}
              onPromptSeedConsumed={handleSeedConsumed}
            />
          </div>

          <div
            className="ws-starter-row ws-enter ws-d2 mt-5 flex flex-wrap items-center justify-center gap-2.5"
            data-testid="pro-workspace-starters"
          >
            {STARTER_KEYS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() =>
                  setStarterSeed({
                    key: nextPromptSeedKey(),
                    text: t(`workspace.tour.examples.${id}.prompt`),
                    send: false,
                  })
                }
                className="ws-starter-chip"
              >
                <Sparkles className="ws-starter-chip-icon size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{t(`workspace.tour.examples.${id}.label`)}</span>
              </button>
            ))}
          </div>
        </section>

        <section
          data-testid="pro-workspace-featured"
          className="ws-featured flex w-full flex-col items-center [&>div]:mt-0"
        >
          {homeSection ? (
            <div className="w-full" data-testid="pro-workspace-host-section">
              {homeSection}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
