/**
 * Lets browsers ask for part of an explainer video. Cloudflare Pages sends a static file whole whatever is
 * asked for, and iPhones and iPads refuse to play a video from a server that does that; other browsers cannot
 * jump ahead. Pages runs this for /explainers/* only, and the rest of the site stays static. On a host that
 * answers range requests itself, this file is not needed.
 */
export async function onRequest({ request, next }) {
  const asset = await next();
  const type = asset.headers.get('content-type') ?? '';
  if (!['GET', 'HEAD'].includes(request.method) || asset.status !== 200 || !type.startsWith('video/')) return asset;

  const headers = new Headers(asset.headers);
  headers.set('accept-ranges', 'bytes');
  const whole = () => new Response(asset.body, { status: 200, headers });

  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') ?? '');
  const ifRange = request.headers.get('if-range');
  if (request.method === 'HEAD' || !range || (!range[1] && !range[2]) || (ifRange && ifRange !== asset.headers.get('etag'))) return whole();

  const body = await asset.arrayBuffer();
  const size = body.byteLength;
  // "bytes=500-" and "bytes=500-999" count from the start; "bytes=-500" means the last 500 bytes.
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end || start >= size) {
    headers.set('content-range', `bytes */${size}`);
    headers.delete('content-length');
    return new Response(null, { status: 416, headers });
  }
  headers.set('content-range', `bytes ${start}-${end}/${size}`);
  headers.set('content-length', String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}
