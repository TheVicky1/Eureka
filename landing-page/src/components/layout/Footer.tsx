import Link from 'next/link';
import { APP_HREF } from '../../lib/routes';

export function Footer() {
  return (
    <footer className="lp-surface-forest border-t border-[#B99A5D]/35">
      <div className="lp-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="lp-serif text-2xl font-bold tracking-tight text-[#F7EFDF]">
              Eureka
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F7EFDF]/74">
              An open-source, multi-agent interactive classroom built to turn your notes and
              questions into deep, testable understanding.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B99A5D]">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7EFDF]/80">
              <li>
                <Link href={APP_HREF} className="transition hover:text-[#F7EFDF]">
                  Enter Classroom
                </Link>
              </li>
              <li>
                <a href="#showcase" className="transition hover:text-[#F7EFDF]">
                  Classroom Experience
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition hover:text-[#F7EFDF]">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#capabilities" className="transition hover:text-[#F7EFDF]">
                  Capabilities
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B99A5D]">
              Open Source
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7EFDF]/80">
              <li>
                <a
                  href="https://github.com/TheVicky1/Eureka"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#F7EFDF]"
                >
                  Eureka Repository (GitHub)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#B99A5D]/25 pt-6 text-xs text-[#F7EFDF]/64 sm:flex-row sm:items-center">
          <p>Eureka · Team CharMinars</p>
          <p>Released under the MIT License</p>
        </div>
      </div>
    </footer>
  );
}
