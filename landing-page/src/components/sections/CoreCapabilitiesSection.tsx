import { CORE_CAPABILITIES } from '../../lib/content';

export function CoreCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#2E1E14] py-20 lg:py-24"
    >
      {/* Realistic walnut-framed cork noticeboard on sunlit classroom wall */}
      <img
        src="/landing-assets/classroom/noticeboard-wall.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F140C]/78 via-[#1F140C]/34 to-[#1F140C]/58"
      />

      <div className="lp-container relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2E8D5]">
            04 &nbsp;·&nbsp; Academic Noticeboard
          </p>
          <h2
            id="capabilities-heading"
            className="lp-serif mt-3 text-[clamp(2.25rem,3.9vw,3.35rem)] font-semibold leading-[1.08] text-[#F7EFDF] drop-shadow-[0_2px_8px_rgba(18,12,7,0.45)]"
          >
            Designed for how deep <span className="italic text-[#F2E8D5]">understanding</span>{' '}
            forms.
          </h2>
        </div>

        {/* 4 ivory academic notices pinned directly onto the walnut-framed corkboard */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {CORE_CAPABILITIES.map((item) => (
            <article key={item.id} className="lp-notice-sheet relative px-7 pb-7 pt-9 sm:px-8">
              {/* Centered brass push-pin */}
              <span
                className="lp-brass-pin absolute left-1/2 top-3.5 -translate-x-1/2"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-4 border-b border-[#3D281C]/14 pb-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#304536]">
                  {item.roman}. &nbsp;{item.note}
                </span>
              </div>

              <h3 className="lp-serif mt-4 text-[1.5rem] font-semibold leading-snug text-[#1E2019]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-[#4B463C]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
