import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { APP_HREF } from '../../lib/routes';

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="lp-surface-ivory border-t border-[#3D281C]/12 py-[var(--lp-section-py)]"
    >
      <div className="lp-container">
        <div className="relative overflow-hidden rounded-[10px] shadow-[0_24px_56px_-18px_rgba(18,34,25,0.45)]">
          {/* Photorealistic walnut-framed chalkboard with stacked books in lower-right */}
          <img
            src="/landing-assets/classroom/cta-chalkboard-books.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#122219]/36"
          />

          <div className="relative z-10 mx-auto max-w-2xl px-8 py-16 text-center sm:px-14 sm:py-24">
            <h2
              id="final-cta-heading"
              className="lp-serif text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#F7EFDF] drop-shadow-[0_2px_10px_rgba(12,22,16,0.4)]"
            >
              Your next classroom begins with a question.
            </h2>

            <p className="mx-auto mt-4 max-w-[46ch] text-base leading-relaxed text-[#F7EFDF]/86 sm:text-lg">
              Choose something you have always wanted to understand. Let Eureka build the classroom
              around your notes and guide you through it.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link href={APP_HREF} className="lp-btn-ivory">
                Create Your Classroom
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#showcase" className="lp-btn-chalk-outline">
                Explore Eureka
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
