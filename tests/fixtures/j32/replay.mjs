import { readFileSync } from 'node:fs';

export function recordedWebsite(name) {
  const directory = new URL(`./${name}/`, import.meta.url);
  const { domain, capturedAt, responses } = JSON.parse(
    readFileSync(new URL('capture.json', directory), 'utf8'),
  );
  const entries = new Map(responses.map(response => [
    response.url,
    {
      status: response.status,
      contentType: response.contentType,
      location: response.location,
      body: response.filename ? readFileSync(new URL(response.filename, directory), 'utf8') : undefined,
    },
  ]));
  const requested = [];
  return {
    domain,
    capturedAt,
    requested,
    now: () => new Date(capturedAt),
    request: async (url, signal) => {
      signal.throwIfAborted();
      requested.push(url.href);
      return entries.get(url.href) ?? { status: 404 };
    },
  };
}
