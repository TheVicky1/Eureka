import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_BRAND } from '@/lib/brand/brand-config';
import { workbenchResourceFor } from '@/lib/i18n/workbench';

const root = path.resolve(__dirname, '../../..');
const read = (file: string) => readFileSync(path.join(root, file));
const locales = readdirSync(path.join(root, 'lib/i18n/locales'))
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.slice(0, -5));

function oldProductCopy(value: unknown, key = ''): string[] {
  if (typeof value === 'string') {
    // The real configuration filename is a compatibility contract, not branding.
    const visible = value.replaceAll('openmaic.yml', 'server configuration');
    return /openmaic/i.test(visible) && key !== 'brand.attribution' ? [key] : [];
  }
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([name, child]) =>
    oldProductCopy(child, key ? `${key}.${name}` : name),
  );
}

describe('Eureka product surfaces', () => {
  it.each(locales)('keeps %s product copy branded and upstream credit explicit', (locale) => {
    const resource = JSON.parse(read(`lib/i18n/locales/${locale}.json`).toString());
    expect(oldProductCopy(resource)).toEqual([]);
    expect(oldProductCopy(workbenchResourceFor(locale))).toEqual([]);
    expect(resource.brand.attribution).toMatch(/OpenMAIC.*MIT/);
  });

  it('serves the supplied Eureka icons through Next metadata file conventions', () => {
    expect(read('app/favicon.ico')).toEqual(read('public/favicon.ico'));
    expect(read('app/apple-icon.png')).toEqual(read('public/apple-touch-icon.png'));
    const manifest = JSON.parse(read('public/site.webmanifest').toString());
    expect(manifest.name).toBe(DEFAULT_BRAND.productName);
    expect(manifest.short_name).toBe(DEFAULT_BRAND.shortName);
    expect(manifest.theme_color).toBe(DEFAULT_BRAND.themeColor);
    for (const icon of manifest.icons) expect(read(`public${icon.src}`).length).toBeGreaterThan(0);
    for (const src of [DEFAULT_BRAND.logoSrc, DEFAULT_BRAND.markSrc]) {
      expect(read(`public${src}`).length).toBeGreaterThan(0);
    }
  });
});
