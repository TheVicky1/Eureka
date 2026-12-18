import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ChalkUnderline } from '../decorative/ChalkIllustrations';
import { APP_HREF } from '../../lib/routes';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Welcome to Eureka"
      className="relative isolate w-full overflow-hidden bg-[#122219]"
    >
      {/* Desktop architectural classroom environment (lg+) */}
      <div className="relative hidden w-full lg:block">
        <div className="relative mx-auto h-[calc(100svh-76px)] min-h-[620px] max-h-[860px] w-full overflow-hidden">
          <img
            src="/landing-assets/classroom/hero-classroom-desktop.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="h-full w-full scale-[1.04] object-cover object-[50%_42%] select-none"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#122219]/24 via-transparent to-[#122219]/38"
          />

          {/* Centered editorial composition positioned cleanly inside the walnut-framed chalkboard */}
          <div className="absolute inset-x-0 top-[24%] bottom-[34%] flex items-center justify-center px-6">
            <div className="lp-reveal relative flex w-[46%] max-w-[700px] flex-col items-center justify-center px-4 text-center">
              <h1 className="lp-serif text-[clamp(2.1rem,3.25vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.015em] text-[#F7EFDF] drop-shadow-[0_2px_12px_rgba(12,22,16,0.42)]">
                Turn Curiosity into{' '}
                <span className="relative inline-block italic">
                  Understanding.
                  <ChalkUnderline className="mx-auto mt-1 w-[92%]" />
                </span>
              </h1>

              <p className="mx-auto mt-3.5 max-w-[44ch] text-[clamp(0.9rem,1.02vw,1.04rem)] leading-[1.56] text-[#F7EFDF]/88">
                Bring your notes, slides, or a single question. Step into a live seminar with a
                teacher at the board and classmates who think alongside you.
              </p>

              <div className="mt-5 flex items-center justify-center">
                <Link href={APP_HREF} className="lp-btn-ivory">
                  Enter Classroom
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile intentionally designed classroom hero (< lg) */}
      <div className="relative block w-full lg:hidden">
        <div className="relative min-h-[600px] w-full overflow-hidden sm:min-h-[660px]">
          <img
            src="/landing-assets/classroom/hero-classroom-mobile.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#122219]/42"
          />

          <div className="lp-container relative z-10 flex min-h-[600px] flex-col items-center justify-center py-16 text-center sm:min-h-[660px]">
            <div className="lp-walnut-frame w-full max-w-[540px]">
              <div className="lp-surface-chalkboard rounded-[5px] px-6 py-10 sm:px-9 sm:py-12">
                <h1 className="lp-serif text-[clamp(2.25rem,7.6vw,3.3rem)] font-bold leading-[1.1] text-[#F7EFDF]">
                  Turn Curiosity into{' '}
                  <span className="relative inline-block italic">
                    Understanding.
                    <ChalkUnderline className="mx-auto mt-1 w-[88%]" />
                  </span>
                </h1>

                <p className="mx-auto mt-4 max-w-[38ch] text-base leading-relaxed text-[#F7EFDF]/86">
                  Bring your notes, slides, or a single question. Step into a live seminar with a
                  teacher at the board and classmates who think alongside you.
                </p>

                <div className="mt-7 flex items-center justify-center">
                  <Link href={APP_HREF} className="lp-btn-ivory w-full sm:w-auto">
                    Enter Classroom
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
