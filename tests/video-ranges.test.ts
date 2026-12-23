/** The function that answers partial requests for our videos, which iPhones and iPads need. */
import { describe, expect, it } from 'vitest';
import { onRequest } from '../functions/explainers/[file].js';

const bytes = Uint8Array.from({ length: 1000 }, (_, i) => i % 251);
async function ask(headers: Record<string, string> = {}, { type = 'video/mp4', status = 200, method = 'GET' } = {}) {
  const request = new Request('https://example.test/explainers/a.mp4', { headers, method });
  const next = async () => new Response(status === 304 ? null : bytes, { status, headers: { 'content-type': type, 'content-length': '1000', etag: '"v1"' } });
  const response: Response = await onRequest({ request, next });
  return { response, body: new Uint8Array(await response.arrayBuffer()) };
}

describe('video ranges', () => {
  it('sends the whole file when no part is asked for, and says that parts are possible', async () => {
    const { response, body } = await ask();
    expect(response.status).toBe(200);
    expect(response.headers.get('accept-ranges')).toBe('bytes');
    expect(body.length).toBe(1000);
  });

  it.each([
    ['bytes=0-1', 0, 1],
    ['bytes=500-', 500, 999],
    ['bytes=900-5000', 900, 999],
    ['bytes=-100', 900, 999],
  ])('answers %s', async (range, start, end) => {
    const { response, body } = await ask({ range });
    expect(response.status).toBe(206);
    expect(response.headers.get('content-range')).toBe(`bytes ${start}-${end}/1000`);
    expect(response.headers.get('content-length')).toBe(String(end - start + 1));
    expect(body).toEqual(bytes.slice(start, end + 1));
  });

  it('refuses a part past the end', async () => {
    const { response } = await ask({ range: 'bytes=1000-' });
    expect(response.status).toBe(416);
    expect(response.headers.get('content-range')).toBe('bytes */1000');
  });

  it('sends the whole file for unknown ranges and for an older copy', async () => {
    expect((await ask({ range: 'bytes=0-1,5-6' })).response.status).toBe(200);
    expect((await ask({ range: 'bytes=-' })).response.status).toBe(200);
    expect((await ask({ range: 'bytes=0-1', 'if-range': '"v0"' })).response.status).toBe(200);
    expect((await ask({ range: 'bytes=0-1', 'if-range': '"v1"' })).response.status).toBe(206);
  });

  it('leaves pictures and other answers alone', async () => {
    expect((await ask({ range: 'bytes=0-1' }, { type: 'image/jpeg' })).response.headers.has('accept-ranges')).toBe(false);
    expect((await ask({ range: 'bytes=0-1' }, { status: 304 })).response.status).toBe(304);
  });
});
