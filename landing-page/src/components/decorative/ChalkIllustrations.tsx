import type { ExampleTopic, WorkflowStep } from '../../lib/content';

export function ChalkUnderline({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 14" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 9.5C58 4.2 184 3.4 277 7.8"
        stroke="#B99A5D"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
      <path
        d="M16 12C94 8.5 196 8.2 262 10.6"
        stroke="#F7EFDF"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

/** Restrained white-chalk university hall + subtle learning checklist for hero chalkboard right side */
export function ChalkUniversitySketch({ className = '' }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {/* Subtle handwritten chalk checklist */}
      <div className="mb-3 flex justify-end pr-2">
        <ul className="lp-hand space-y-0.5 text-[1.05rem] leading-tight text-[#F7EFDF]/80">
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-[2px] border border-[#F7EFDF]/55 text-center text-[9px] leading-[10px]">
              ✓
            </span>
            <span>Read</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-[2px] border border-[#F7EFDF]/55 text-center text-[9px] leading-[10px]">
              ✓
            </span>
            <span>Question</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-[2px] border border-[#F7EFDF]/55 text-center text-[9px] leading-[10px]">
              ✓
            </span>
            <span>Understand</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-[2px] border border-[#F7EFDF]/55 text-center text-[9px] leading-[10px]">
              ✓
            </span>
            <span>Apply</span>
          </li>
        </ul>
      </div>

      {/* Classical university facade in restrained chalk linework */}
      <svg viewBox="0 0 280 155" fill="none" className="w-full max-w-[260px] text-[#F7EFDF]">
        {/* Ground line */}
        <path
          d="M8 142H272"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Cupola & Spire */}
        <path
          d="M140 12V28M128 38L140 24L152 38M131 38V52H149V38"
          stroke="currentColor"
          strokeOpacity="0.68"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="140"
          cy="45"
          r="3.5"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        {/* Main Pediment & Roof */}
        <path
          d="M42 74L140 48L238 74"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M92 74L140 56L188 74"
          stroke="currentColor"
          strokeOpacity="0.75"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Main Building Body */}
        <rect
          x="52"
          y="74"
          width="176"
          height="68"
          stroke="currentColor"
          strokeOpacity="0.62"
          strokeWidth="1.2"
        />
        {/* Center Portico Columns */}
        <path
          d="M104 74V142M120 74V142M160 74V142M176 74V142"
          stroke="currentColor"
          strokeOpacity="0.58"
          strokeWidth="1.1"
        />
        {/* Arched Entrance */}
        <path
          d="M132 142V114C132 108 148 108 148 114V142"
          stroke="currentColor"
          strokeOpacity="0.78"
          strokeWidth="1.2"
        />
        {/* Left & Right Arched Windows */}
        {[66, 84, 192, 210].map((x) => (
          <g key={x} stroke="currentColor" strokeOpacity="0.52" strokeWidth="1">
            <path d={`M${x} 102V89C${x} 85 ${x + 10} 85 ${x + 10} 89V102H${x}Z`} />
            <path d={`M${x} 128V115C${x} 111 ${x + 10} 111 ${x + 10} 115V128H${x}Z`} />
          </g>
        ))}
        {/* Soft sketched foliage */}
        <path
          d="M24 142C16 132 18 116 30 112C34 102 48 106 48 118C54 122 52 136 44 142"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M236 142C228 134 230 120 242 116C246 106 260 110 260 122C266 128 264 138 256 142"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function ChalkStepIllustration({ id }: { id: WorkflowStep['id'] }) {
  if (id === 'choose') {
    return (
      <svg viewBox="0 0 64 56" fill="none" className="h-12 w-14 text-[#F7EFDF]" aria-hidden="true">
        <path
          d="M12 10H38L48 20V48H12V10Z"
          stroke="currentColor"
          strokeOpacity="0.82"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M38 10V20H48" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.4" />
        <path
          d="M20 28H40M20 35H36M20 42H30"
          stroke="#B99A5D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'generate') {
    return (
      <svg viewBox="0 0 64 56" fill="none" className="h-12 w-14 text-[#F7EFDF]" aria-hidden="true">
        <rect
          x="8"
          y="10"
          width="48"
          height="32"
          rx="2"
          stroke="currentColor"
          strokeOpacity="0.82"
          strokeWidth="1.6"
        />
        <path d="M22 48H42M32 42V48" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" />
        <path
          d="M17 31L26 22L34 28L46 17"
          stroke="#B99A5D"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'explore') {
    return (
      <svg viewBox="0 0 64 56" fill="none" className="h-12 w-14 text-[#F7EFDF]" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r="7"
          stroke="currentColor"
          strokeOpacity="0.84"
          strokeWidth="1.6"
        />
        <circle cx="44" cy="22" r="6" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" />
        <path
          d="M12 44C12 37 16.5 33 22 33C27.5 33 32 37 32 44"
          stroke="currentColor"
          strokeOpacity="0.84"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M36 44C36 38.5 39.5 35 44 35C48.5 35 52 38.5 52 44"
          stroke="#B99A5D"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 56" fill="none" className="h-12 w-14 text-[#F7EFDF]" aria-hidden="true">
      <circle cx="32" cy="28" r="18" stroke="currentColor" strokeOpacity="0.78" strokeWidth="1.6" />
      <path
        d="M23 28.5L29.5 35L42 22"
        stroke="#B99A5D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChalkSubjectDiagram({ id }: { id: ExampleTopic['id'] }) {
  if (id === 'neural') {
    return (
      <svg
        viewBox="0 0 180 86"
        fill="none"
        className="h-20 w-full text-[#F7EFDF]"
        aria-hidden="true"
      >
        <path
          d="M32 22L90 18M32 22L90 44M32 22L90 70M32 64L90 18M32 64L90 44M32 64L90 70M90 18L148 44M90 44L148 44M90 70L148 44"
          stroke="currentColor"
          strokeOpacity="0.34"
          strokeWidth="1.1"
        />
        {[
          [32, 22],
          [32, 64],
          [90, 18],
          [90, 44],
          [90, 70],
          [148, 44],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="6.5"
            fill="#1C3026"
            stroke={idx === 5 ? '#B99A5D' : '#F7EFDF'}
            strokeWidth="1.5"
          />
        ))}
      </svg>
    );
  }
  if (id === 'dsa') {
    return (
      <svg
        viewBox="0 0 180 86"
        fill="none"
        className="h-20 w-full text-[#F7EFDF]"
        aria-hidden="true"
      >
        <path
          d="M90 18L52 44M90 18L128 44M52 44L34 70M52 44L70 70M128 44L146 70"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.3"
        />
        {[
          [90, 18, true],
          [52, 44, false],
          [128, 44, false],
          [34, 70, false],
          [70, 70, true],
          [146, 70, false],
        ].map(([cx, cy, highlight], idx) => (
          <circle
            key={idx}
            cx={cx as number}
            cy={cy as number}
            r="7"
            fill="#1C3026"
            stroke={highlight ? '#B99A5D' : '#F7EFDF'}
            strokeWidth="1.5"
          />
        ))}
      </svg>
    );
  }
  if (id === 'flight') {
    return (
      <svg
        viewBox="0 0 180 86"
        fill="none"
        className="h-20 w-full text-[#F7EFDF]"
        aria-hidden="true"
      >
        {/* Airfoil cross-section */}
        <path
          d="M36 48C56 30 108 32 146 46C106 54 58 55 36 48Z"
          stroke="#F7EFDF"
          strokeWidth="1.6"
          fill="rgba(247,239,223,0.06)"
        />
        {/* Airflow streamlines */}
        <path
          d="M16 32C60 16 116 18 164 34"
          stroke="#B99A5D"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <path
          d="M16 64C64 68 118 66 164 62"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.1"
          strokeDasharray="4 3"
        />
        {/* Lift vector */}
        <path
          d="M88 32V12M83 17L88 12L93 17"
          stroke="#B99A5D"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 86" fill="none" className="h-20 w-full text-[#F7EFDF]" aria-hidden="true">
      <ellipse
        cx="90"
        cy="44"
        rx="70"
        ry="26"
        stroke="currentColor"
        strokeOpacity="0.38"
        strokeWidth="1.2"
      />
      <ellipse
        cx="90"
        cy="44"
        rx="44"
        ry="16"
        stroke="currentColor"
        strokeOpacity="0.52"
        strokeWidth="1.2"
      />
      <circle cx="90" cy="44" r="8" fill="#B99A5D" fillOpacity="0.85" />
      <circle cx="134" cy="44" r="4" fill="#F7EFDF" />
      <circle cx="42" cy="24" r="5" fill="#F7EFDF" fillOpacity="0.85" />
    </svg>
  );
}
