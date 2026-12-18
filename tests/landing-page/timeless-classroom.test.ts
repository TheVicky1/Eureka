// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => createElement('a', { href, ...rest }, children),
}));

import { TimelessClassroomLanding } from '@/landing-page/src/components/TimelessClassroomLanding';

let host: HTMLDivElement;

beforeEach(() => {
  host = document.createElement('div');
  document.body.appendChild(host);
});

afterEach(() => {
  host.remove();
});

describe('TimelessClassroomLanding', () => {
  it('renders all key academic sections and legitimate routes without fabricated stats', async () => {
    const root = createRoot(host);
    await act(async () => {
      root.render(createElement(TimelessClassroomLanding));
    });

    const text = host.textContent ?? '';
    expect(text).toContain('Turn Curiosity into');
    expect(text).toContain('Understanding.');
    expect(text).toContain('A classroom that begins with your');
    expect(text).toContain('More than a lesson. A living');
    expect(text).toContain('From raw notes to');
    expect(text).toContain('Designed for how deep');
    expect(text).toContain('What are you curious about');
    expect(text).toContain('Knowledge grows when it is shared.');
    expect(text).toContain('Your next classroom begins with a question.');
    expect(text).toContain('Released under the MIT License');
    expect(text).not.toContain('OpenMAIC');

    // Every call to action enters the app at `/`; `/learn` does not exist.
    expect(host.querySelectorAll('a[href="/learn"]')).toHaveLength(0);
    const appLinks = host.querySelectorAll('a[href="/"]');
    expect(appLinks.length).toBeGreaterThanOrEqual(4);

    await act(async () => {
      root.unmount();
    });
  });

  it('toggles the mobile navigation drawer and selects seats in the classroom plan', async () => {
    const root = createRoot(host);
    await act(async () => {
      root.render(createElement(TimelessClassroomLanding));
    });

    const menuBtn = host.querySelector(
      'button[aria-controls="lp-mobile-nav"]',
    ) as HTMLButtonElement | null;
    expect(menuBtn).not.toBeNull();
    expect(menuBtn!.getAttribute('aria-expanded')).toBe('false');

    await act(async () => {
      menuBtn!.click();
    });
    expect(menuBtn!.getAttribute('aria-expanded')).toBe('true');
    expect(host.querySelector('#lp-mobile-nav')).not.toBeNull();

    const plan = host.querySelector('[aria-label="Stepwise university classroom scene"]');
    expect(plan).not.toBeNull();
    const seatButton = (name: string) =>
      Array.from(plan!.querySelectorAll('button')).find((b) =>
        b.textContent?.trim().endsWith(name),
      ) as HTMLButtonElement | undefined;

    // The curious classmate is introduced first.
    expect(seatButton('Curious classmate')!.getAttribute('aria-pressed')).toBe('true');
    expect(host.textContent).toContain('Asks the questions');

    const thinker = seatButton('Thinker');
    expect(thinker).toBeDefined();
    await act(async () => {
      thinker!.click();
    });
    expect(thinker!.getAttribute('aria-pressed')).toBe('true');
    expect(seatButton('Curious classmate')!.getAttribute('aria-pressed')).toBe('false');
    expect(host.textContent).toContain('Pushes back');

    await act(async () => {
      root.unmount();
    });
  });
});
