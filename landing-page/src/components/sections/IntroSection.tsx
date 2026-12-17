export function IntroSection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="intro-heading"
      className="lp-surface-ivory scroll-mt-20 py-20 lg:py-28"
    >
      <div className="lp-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric 5-col editorial typography */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#304536]">
              01 &nbsp;·&nbsp; Philosophy
            </p>

            <h2
              id="intro-heading"
              className="lp-serif mt-4 text-[clamp(2.35rem,3.9vw,3.4rem)] font-semibold leading-[1.06] text-[#1E2019]"
            >
              A classroom that begins with your{' '}
              <span className="italic text-[#304536]">curiosity.</span>
            </h2>

            <p className="mt-6 text-[1.05rem] leading-[1.75] text-[#4B463C]">
              Chatbots hand you flat answers. Eureka turns your PDFs, lecture decks, or questions
              into a live seminar—where an AI Teacher draws on the board while a Questioner and
              Challenger surface the exact misconceptions you would otherwise miss.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#3D281C]/15 pt-5 text-xs font-medium tracking-wide text-[#1E2019]">
              <span>Page-cited notes</span>
              <span className="text-[#B99A5D]" aria-hidden="true">
                ·
              </span>
              <span>Interruptible voice</span>
              <span className="text-[#B99A5D]" aria-hidden="true">
                ·
              </span>
              <span>Test-verified projects</span>
            </div>
          </div>

          {/* Asymmetric 7-col gallery-framed photograph */}
          <div className="lg:col-span-7">
            <figure className="overflow-hidden rounded-[8px] border border-[#3D281C]/16 bg-[#F8F2E6] p-2.5 shadow-[0_22px_48px_-20px_rgba(61,40,28,0.24)] sm:p-3">
              <img
                src="/landing-assets/illustrations/academic-desk-notebook.jpg"
                alt="An open ivory academic notebook beside a forest-green cloth-bound book and brass fountain pen on a sunlit walnut desk"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-[5px] object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
