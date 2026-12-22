import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { site } from '../src/config/site';

/**
 * The picture and icon that apps show with a shared link. Limits: WhatsApp ignores pictures of 600 KB
 * or more; Messages wants pictures at least 900 px wide and square icons of at least 108 px.
 */
const read = (path: string) => readFileSync(new URL(`../public${path}`, import.meta.url));
const pngSize = (png: Buffer) => ({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) });

describe('link preview images', () => {
  it('has a picture of the size the pages declare, within the limits of the apps', () => {
    const png = read(site.shareImage.path);
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(pngSize(png)).toEqual({ width: site.shareImage.width, height: site.shareImage.height });
    expect(site.shareImage.width).toBeGreaterThanOrEqual(900);
    expect(png.length).toBeLessThan(600_000);
  });

  it('has a 180 px square icon for phones', () => {
    expect(pngSize(read('/apple-touch-icon.png'))).toEqual({ width: 180, height: 180 });
  });
});
