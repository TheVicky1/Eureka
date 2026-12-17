import { BookOpen, Clock, Presentation, Users } from 'lucide-react';
import { CAPABILITY_STRIP, type CapabilityStripItem } from '../../lib/content';

const STRIP_ICONS: Record<CapabilityStripItem['id'], typeof BookOpen> = {
  generated: BookOpen,
  interactive: Presentation,
  agents: Users,
  pace: Clock,
};

export function CapabilityStrip() {
  return (
    <section
      aria-label="Key capabilities"
      className="lp-surface-forest border-y border-[#B99A5D]/30"
    >
      <div className="lp-container py-9 md:py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#B99A5D]/25">
          {CAPABILITY_STRIP.map((item) => {
            const Icon = STRIP_ICONS[item.id];
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B99A5D]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="lp-serif text-base font-bold text-[#F7EFDF]">{item.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F7EFDF]/74">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
