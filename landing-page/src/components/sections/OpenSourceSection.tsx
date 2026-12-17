import { ArrowUpRight, BookMarked, GitBranch } from 'lucide-react';

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#2B1B12] py-20 lg:py-24"
    >
      {/* Sunlit walnut study desk in quiet seminar room */}
      <img
        src="/landing-assets/classroom/study-desk-surface.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#1A100A]/30" />

      <div className="lp-container relative z-10">
        {/* Single prominent academic manuscript resting on the sunlit walnut table */}
        <div className="mx-auto max-w-4xl rounded-[6px] border border-[#3D281C]/30 bg-[#F7F0E2] p-3 shadow-[0_26px_60px_-18px_rgba(18,12,7,0.65)] sm:p-4">
          <div className="grid grid-cols-1 items-center gap-8 border border-[#B99A5D]/45 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#304536]">
                06 &nbsp;·&nbsp; Academic Prospectus &amp; Open Source
              </p>
              <h2
                id="open-source-heading"
                className="lp-serif mt-3 text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] text-[#1E2019]"
              >
                Knowledge grows when it is <span className="italic text-[#304536]">shared.</span>
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.75] text-[#4B463C]">
                Eureka is released as open-source software under the MIT License. Inspect the code,
                bring your own model providers, self-host with PostgreSQL, and contribute
                improvements back to the community.
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#3D281C]/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <a
                href="https://github.com/TheVicky1/Eureka"
                target="_blank"
                rel="noreferrer"
                className="lp-btn-forest w-full justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-[#B99A5D]" aria-hidden="true" />
                  View Eureka on GitHub
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/TheVicky1/Eureka/blob/main/README.md"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-between rounded-[6px] border border-[#3D281C]/22 bg-[#EFE5D1] px-4 py-2.5 text-sm font-semibold text-[#1E2019] transition hover:bg-[#E8D8BB]"
              >
                <span className="inline-flex items-center gap-2">
                  <BookMarked className="h-4 w-4 text-[#304536]" aria-hidden="true" />
                  Documentation &amp; MIT License
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
