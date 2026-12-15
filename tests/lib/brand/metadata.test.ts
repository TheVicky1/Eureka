import { expect, it } from 'vitest';
import { metadataBaseFor } from '@/lib/brand/metadata';

it('keeps the development port when resolving social previews', () => {
  expect(metadataBaseFor(new Headers({ host: 'localhost:3002' })).origin).toBe(
    'http://localhost:3002',
  );
});

it('uses the public HTTPS origin behind a reverse proxy', () => {
  expect(
    metadataBaseFor(
      new Headers({
        host: 'internal:3000',
        'x-forwarded-host': 'eureka.example, internal:3000',
        'x-forwarded-proto': 'https, http',
      }),
    ).origin,
  ).toBe('https://eureka.example');
});

it.each([
  'bad host',
  'user:secret@host.test',
  'host.test/path',
  'host.test?x=1',
  'host.test#fragment',
])('does not fail rendering or emit credentials for malformed host %s', (host) => {
  expect(metadataBaseFor(new Headers({ host })).origin).toBe('http://localhost:3000');
});
