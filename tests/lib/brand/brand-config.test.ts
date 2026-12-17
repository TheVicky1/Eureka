import { describe, expect, it } from 'vitest';
import { DEFAULT_BRAND } from '@/lib/brand/brand-config';

describe('DEFAULT_BRAND (single-brand build)', () => {
  it('uses the original product identity for full chrome', () => {
    expect(DEFAULT_BRAND.productName).toBe('Eureka');
    expect(DEFAULT_BRAND.shortName).toBe('Eureka');
    expect(DEFAULT_BRAND.markSrc).toBe('/android-chrome-192x192.png');
    expect(DEFAULT_BRAND.themeColor).toBe('#3155E7');
  });

  it('marks its horizontal logo as already containing the wordmark', () => {
    expect(DEFAULT_BRAND.logoHasWordmark).toBe(true);
    expect(DEFAULT_BRAND.logoSrc).toBe('/brand/eureka-banner.png');
  });
});
