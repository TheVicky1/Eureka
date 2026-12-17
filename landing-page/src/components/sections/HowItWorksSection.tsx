import { ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../../lib/content';
import { ChalkStepIllustration } from '../decorative/ChalkIllustrations';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-heading"
      className="lp-surface-ivory py-[var(--lp-section-py)]"
    >
      <div className="lp-container">
        <div className="lp-walnut-frame">
          <div className="lp-surface-chalkboard rounded-[6px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-18">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5D]">
                III · Learning Architecture
              </p>
              <h2
                id="workflow-heading"
                className="lp-serif mt-3 text-[clamp(2.35rem,4.1vw,3.5rem)] font-semibold leading-[1.08] text-[#F7EFDF]"
              >
                From raw notes to <span className="italic text-[#F2E8D5]">verified mastery.</span>
              </h2>
              <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#F7EFDF]/82">
                An end-to-end pedagogical pipeline—combining source-grounded RAG, multi-agent
                orchestration, interactive sandboxes, and portable exports.
              </p>
            </div>

            {/* Unified chalkboard instructional flow */}
            <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {WORKFLOW_STEPS.map((step, index) => (
                <li
                  key={step.id}
                  className="relative flex flex-col border-l border-[#F7EFDF]/20 pl-5 lg:border-l-0 lg:border-t lg:border-[#F7EFDF]/20 lg:pl-0 lg:pt-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="lp-serif text-base font-bold tracking-wider text-[#B99A5D]">
                      {step.roman}.
                    </span>
                    {index < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-[#B99A5D]/60 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="mt-4">
                    <ChalkStepIllustration id={step.id} />
                  </div>

                  <h3 className="lp-serif mt-4 text-2xl font-semibold leading-snug text-[#F7EFDF]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.68] text-[#F7EFDF]/82">
                    {step.description}
                  </p>
                  <span className="lp-hand mt-auto pt-4 text-xl text-[#B99A5D]">
                    {step.annotation}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
