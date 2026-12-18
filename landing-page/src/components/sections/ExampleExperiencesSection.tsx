import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EXAMPLE_TOPICS, type ExampleTopic } from '../../lib/content';
import { ChalkSubjectDiagram } from '../decorative/ChalkIllustrations';
import { APP_HREF } from '../../lib/routes';

const VOLUME_FINISHES: Record<
  ExampleTopic['id'],
  { bg: string; foil: string; text: string; muted: string }
> = {
  neural: {
    bg: 'bg-[#1C3026] border-[#B99A5D]/40',
    foil: 'border-[#B99A5D]/45',
    text: 'text-[#F7EFDF]',
    muted: 'text-[#F2E8D5]/78',
  },
  dsa: {
    bg: 'bg-[#3D281C] border-[#B99A5D]/40',
    foil: 'border-[#B99A5D]/45',
    text: 'text-[#F7EFDF]',
    muted: 'text-[#F2E8D5]/78',
  },
  flight: {
    bg: 'bg-[#263B31] border-[#B99A5D]/40',
    foil: 'border-[#B99A5D]/45',
    text: 'text-[#F7EFDF]',
    muted: 'text-[#F2E8D5]/78',
  },
  solar: {
    bg: 'bg-[#4A291F] border-[#B99A5D]/40',
    foil: 'border-[#B99A5D]/45',
    text: 'text-[#F7EFDF]',
    muted: 'text-[#F2E8D5]/78',
  },
};

export function ExampleExperiencesSection() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#E8D8BB] pt-20 pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Sunlit classroom wall with carved walnut display shelf across lower third */}
      <img
        src="/landing-assets/classroom/bookshelf-wall.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-bottom select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F2E8D5]/72 via-[#F2E8D5]/22 to-transparent"
      />

      <div className="lp-container relative z-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#304536]">
              05 &nbsp;·&nbsp; Reading Shelf
            </p>
            <h2
              id="explore-heading"
              className="lp-serif mt-3 text-[clamp(2.25rem,3.9vw,3.35rem)] font-semibold leading-[1.08] text-[#1E2019]"
            >
              What are you curious about <span className="italic text-[#304536]">today?</span>
            </h2>
            <p className="mt-2.5 text-[1.02rem] leading-relaxed text-[#4B463C]">
              Select a volume from the shelf or bring your own lecture notes to begin.
            </p>
          </div>
          <Link
            href={APP_HREF}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#1C3026] underline decoration-[#B99A5D] underline-offset-4 transition hover:text-[#304536]"
          >
            Start with your own notes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 4 standing cloth-bound academic volumes resting on the walnut shelf */}
        <div className="mt-12 grid grid-cols-1 items-end gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMPLE_TOPICS.map((topic) => {
            const finish = VOLUME_FINISHES[topic.id];
            return (
              <article
                key={topic.id}
                className={`lp-book-volume flex min-h-[340px] flex-col border p-3.5 ${finish.bg}`}
              >
                {/* Gold-foil embossed inner cover frame */}
                <div className={`flex flex-1 flex-col justify-between border p-4 ${finish.foil}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B99A5D]">
                      <span>{topic.subject}</span>
                      <span>{topic.approach}</span>
                    </div>

                    <div className="my-4 border-y border-[#F7EFDF]/12 py-3">
                      <ChalkSubjectDiagram id={topic.id} />
                    </div>

                    <h3 className={`lp-serif text-xl font-semibold leading-snug ${finish.text}`}>
                      {topic.title}
                    </h3>
                    <p className={`mt-2 text-xs leading-relaxed ${finish.muted}`}>
                      {topic.description}
                    </p>
                  </div>

                  <Link
                    href={APP_HREF}
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-[#F7EFDF]/14 pt-3 text-xs font-semibold text-[#B99A5D] transition hover:text-[#F7EFDF]"
                  >
                    Open volume in Eureka
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
