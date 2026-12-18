'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CLASSROOM_SEATS, type ClassroomSeat } from '../../lib/content';
import { APP_HREF } from '../../lib/routes';

type SeatId = ClassroomSeat['id'];

const seat = (id: SeatId) => CLASSROOM_SEATS.find((s) => s.id === id)!;
const STUDENT_ROW: SeatId[] = ['curious', 'you', 'thinker', 'notes'];

interface SelectionProps {
  selected: SeatId;
  onSelect: (id: SeatId) => void;
}

function Avatar({
  person,
  sizeClass,
  active,
}: {
  person: ClassroomSeat;
  sizeClass: string;
  active: boolean;
}) {
  if (!person.avatar) {
    return (
      <span
        aria-hidden="true"
        className={`${sizeClass} flex items-center justify-center rounded-full border-2 border-dashed transition-colors ${
          active
            ? 'border-[#B99A5D] bg-[#B99A5D]/20 text-[#F7EFDF]'
            : 'border-[#B99A5D]/65 bg-[#122219]/75 text-[#F2E8D5]'
        } text-[10px] font-semibold uppercase tracking-[0.12em]`}
      >
        You
      </span>
    );
  }
  return (
    <img
      src={person.avatar}
      alt=""
      aria-hidden="true"
      width={200}
      height={200}
      loading="lazy"
      className={`${sizeClass} rounded-full bg-[#EFE6D2] object-cover`}
    />
  );
}

function TierSeat({
  id,
  selected,
  onSelect,
  variant,
}: SelectionProps & { id: SeatId; variant: 'faculty' | 'student' }) {
  const person = seat(id);
  const active = selected === id;
  const sizeClass =
    variant === 'faculty' ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-11 w-11 sm:h-12 sm:w-12';

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onSelect(id)}
      className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-[6px] px-2 py-1.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#B99A5D] ${
        active ? 'bg-[#F7EFDF]/8' : 'hover:bg-[#F7EFDF]/5'
      }`}
    >
      <span
        className={`rounded-full p-[2.5px] transition-all duration-200 ${
          active
            ? 'ring-2 ring-[#B99A5D] shadow-[0_0_20px_rgba(185,154,93,0.35)]'
            : 'ring-1 ring-[#F7EFDF]/25 group-hover:ring-[#B99A5D]/65'
        }`}
      >
        <Avatar person={person} sizeClass={sizeClass} active={active} />
      </span>
      <span
        className={`text-center text-[11px] font-medium leading-tight transition-colors sm:text-xs ${
          active ? 'text-[#F7EFDF]' : 'text-[#F2E8D5]/72 group-hover:text-[#F7EFDF]'
        }`}
      >
        {person.name}
      </span>
    </button>
  );
}

function UniversityClassroomScene({ selected, onSelect }: SelectionProps) {
  const activePerson = seat(selected);

  return (
    <div className="lp-walnut-frame">
      <div
        role="group"
        aria-label="Stepwise university classroom scene"
        className="lp-surface-chalkboard overflow-hidden rounded-[5px]"
      >
        {/* Step 1: Front Chalkboard & Overhead Brass Light */}
        <div className="border-b border-[#B99A5D]/25 bg-gradient-to-b from-[#15251D] to-[#1C3026] px-5 pb-5 pt-5 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F7EFDF]/12 pb-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B99A5D]">
                Step 01 · Front Chalkboard
              </p>
              <p className="lp-hand mt-0.5 text-2xl leading-tight text-[#F7EFDF]">
                How plants make their food
              </p>
            </div>
            <span className="rounded-[4px] border border-[#B99A5D]/35 bg-[#122219]/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2E8D5]/80">
              6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
            </span>
          </div>
        </div>

        {/* Step 2: Faculty Lectern & Board Tier */}
        <div className="relative border-b border-[#69432B]/70 bg-gradient-to-b from-[#192B22] to-[#15241C] px-5 py-5 sm:px-7">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2E8D5]/55">
              Step 02 · Lectern &amp; Teaching Desk
            </span>
          </div>
          <div className="mx-auto grid max-w-sm grid-cols-2 items-center gap-6">
            <div className="flex justify-center">
              <TierSeat id="teacher" selected={selected} onSelect={onSelect} variant="faculty" />
            </div>
            <div className="flex justify-center">
              <TierSeat id="assistant" selected={selected} onSelect={onSelect} variant="faculty" />
            </div>
          </div>
          {/* Continuous walnut lectern rail */}
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-2.5 w-4/5 rounded-[2px] bg-gradient-to-b from-[#8A5B3A] via-[#69432B] to-[#3D281C] shadow-[0_3px_8px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Step 3: Stepped Seminar Tier (Classmates + Your Seat) */}
        <div className="bg-gradient-to-b from-[#16271E] to-[#111E17] px-4 py-5 sm:px-7">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2E8D5]/55">
              Step 03 · Seminar Row &amp; Your Seat
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
            {STUDENT_ROW.map((id) => (
              <div key={id} className="flex justify-center">
                <TierSeat id={id} selected={selected} onSelect={onSelect} variant="student" />
              </div>
            ))}
          </div>
          {/* Stepped walnut seminar bench rail */}
          <div
            aria-hidden="true"
            className="mt-3 h-3 w-full rounded-[2px] bg-gradient-to-b from-[#8A5B3A] via-[#69432B] to-[#3D281C] shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
          />
        </div>

        {/* Active Seat Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B99A5D]/25 bg-[#0F1B15] px-5 py-3 text-xs sm:px-7">
          <span className="font-medium text-[#F7EFDF]">
            <span className="text-[#B99A5D]">{activePerson.name}:</span> {activePerson.job}
          </span>
          <span className="text-[11px] text-[#F2E8D5]/65">Click any seat to inspect role</span>
        </div>
      </div>
    </div>
  );
}

function RoleList({ selected, onSelect }: SelectionProps) {
  return (
    <ul className="space-y-1">
      {CLASSROOM_SEATS.map((person) => {
        const active = person.id === selected;
        return (
          <li key={person.id}>
            <button
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(person.id)}
              className={`flex w-full cursor-pointer items-center gap-3.5 rounded-[8px] px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#B99A5D] ${
                active ? 'bg-[#F7EFDF]/[0.07]' : 'hover:bg-[#F7EFDF]/[0.04]'
              }`}
            >
              <span
                className={`shrink-0 rounded-full p-[2px] transition-shadow ${
                  active ? 'ring-[1.5px] ring-[#B99A5D]' : 'ring-1 ring-[#F7EFDF]/15'
                }`}
              >
                <Avatar person={person} sizeClass="h-9 w-9" active={active} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span
                    className={`lp-serif text-base transition-colors ${
                      active ? 'text-[#F7EFDF]' : 'text-[#F7EFDF]/75'
                    }`}
                  >
                    {person.name}
                  </span>
                  <span
                    className={`shrink-0 text-xs transition-colors ${
                      active ? 'text-[#B99A5D]' : 'text-[#F2E8D5]/50'
                    }`}
                  >
                    {person.job}
                  </span>
                </span>
                {active && (
                  <span className="lp-reveal mt-0.5 block text-[13px] leading-snug text-[#F2E8D5]/80">
                    {person.description}
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function InteractiveShowcase() {
  const [selected, setSelected] = useState<SeatId>('curious');

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#2B1B12] py-14 lg:py-20"
    >
      {/* Sunlit walnut wood-panelled classroom wall */}
      <img
        src="/landing-assets/textures/walnut-panelling-wall.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A100A]/65 via-[#1A100A]/52 to-[#1A100A]/70"
      />

      <div className="lp-container relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-5">
            <div className="rounded-[12px] border border-[#F7EFDF]/12 bg-[#120B07]/75 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A5D]">
                02 &nbsp;·&nbsp; Inside a Eureka classroom
              </p>
              <h2
                id="showcase-heading"
                className="lp-serif mt-2 text-[clamp(1.75rem,2.4vw,2.25rem)] font-semibold leading-[1.1] text-[#F7EFDF]"
              >
                More than a lesson. A living{' '}
                <span className="italic text-[#F2E8D5]">classroom.</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F2E8D5]/75">
                Every seat is an AI with one job. One seat is yours.
              </p>

              <div className="-mx-3 mt-5 border-t border-[#F7EFDF]/10 pt-4">
                <RoleList selected={selected} onSelect={setSelected} />
              </div>

              <Link
                href={APP_HREF}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7EFDF] underline decoration-[#B99A5D] underline-offset-4 transition hover:text-[#B99A5D]"
              >
                Take your seat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:order-1 lg:col-span-7">
            <UniversityClassroomScene selected={selected} onSelect={setSelected} />
          </div>
        </div>
      </div>
    </section>
  );
}
