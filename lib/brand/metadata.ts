/** Resolve social-image URLs against this request, including reverse-proxy deployments. */
export function metadataBaseFor(headers: Pick<Headers, 'get'>): URL {
  const host = (headers.get('x-forwarded-host') ?? headers.get('host'))?.split(',')[0]?.trim();
  const protocol =
    headers.get('x-forwarded-proto')?.split(',')[0]?.trim() === 'https' ? 'https' : 'http';
  if (host) {
    try {
      const url = new URL(`${protocol}://${host}`);
      if (!url.username && !url.password && url.pathname === '/' && !url.search && !url.hash) {
        return url;
      }
    } catch {
      // A malformed proxy header must not make an otherwise valid page fail.
    }
  }
  return new URL('http://localhost:3000');
}
