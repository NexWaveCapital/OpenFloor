/** Our own explainer videos: recalculates every figure in the scripts and checks that the files match them. */
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { beatSeconds, beatStarts, explainers } from '../src/data/media/explainers';
import { blackScholes, daysToYears, probabilityAbove } from '../src/lib/pricing';

const file = (p: string) => path.resolve(__dirname, '../public', `.${p}`);
const text = (id: string) => explainers.find((e) => e.id === id)!.script.join(' ');
const call = (days: number) => blackScholes({ type: 'call', spot: 100, strike: 100, years: daysToYears(days), vol: 0.25, rate: 0.04 });
const cents = (v: number) => (Math.round(v * 100) / 100).toFixed(2);

/** Running time in seconds from the file's movie header. */
function duration(mp4: Buffer): number {
  const at = mp4.indexOf('mvhd') + 4;
  const long = mp4[at] === 1;
  const scale = mp4.readUInt32BE(at + (long ? 20 : 12));
  return (long ? Number(mp4.readBigUInt64BE(at + 24)) : mp4.readUInt32BE(at + 16)) / scale;
}

describe('explainer files', () => {
  it('exist, are small, and run exactly as long as their script', () => {
    for (const e of explainers) {
      const mp4 = readFileSync(file(e.player.src));
      expect(duration(mp4), `${e.id}: run scripts/explainers/render.mjs`).toBeCloseTo(beatStarts(e.script).at(-1)!, 0);
      expect(mp4.length, e.id).toBeLessThan(3_000_000);
      expect(statSync(file(e.player.poster)).size, e.id).toBeLessThan(300_000);
    }
  });

  it('give enough time to read each line, and each line fits the picture', () => {
    for (const e of explainers) {
      for (const line of e.script) {
        expect(line.length, line).toBeLessThanOrEqual(118);
        expect(line.length / beatSeconds(line), line).toBeLessThanOrEqual(15);
      }
    }
  });
});

describe('explainer figures', () => {
  it('market order: average price and slippage', () => {
    const average = (400 * 50.01 + 600 * 50.02) / 1000;
    expect(text('how-a-market-order-fills')).toContain(`average price is $${average.toFixed(3)}`);
    expect(text('how-a-market-order-fills')).toContain(`extra ${((average - 50.01) * 100).toFixed(1)} cents`);
  });

  it('long call: premium, breakeven, profit and probability', () => {
    const premium = Number(cents(call(30).price));
    const script = text('a-long-call-at-expiration');
    expect(script).toContain(`$${premium.toFixed(2)} a share, or $${Math.round(premium * 100)}`);
    expect(script).toContain(`At $${(100 + premium).toFixed(2)} you have only earned back`);
    expect(script).toContain(`profit is $${Math.round((10 - premium) * 100)}`);
    const chance = probabilityAbove(100, 100 + premium, daysToYears(30), 0.25, 0.04);
    expect(script).toContain(`about a ${Math.round(chance * 100)}% chance`);
    expect(1 - chance).toBeCloseTo(2 / 3, 1);
  });

  it('time decay: values along the curve', () => {
    const script = text('how-time-decay-works');
    expect(script).toContain(`its $${cents(call(30).price)} price`);
    expect(script).toContain(`With 14 days left, the call is worth $${cents(call(14).price)}`);
    expect(script).toContain(`With 7 days left, it is worth $${cents(call(7).price)}`);
    expect(script).toContain(`final day alone takes $${cents(call(1).price)}`);
    expect(call(7).price / call(30).price).toBeLessThan(0.5);
    expect(Math.round((call(30).price - call(29).price) * 100)).toBe(5);
  });

  it('daily settlement: every cash movement and the total', () => {
    const settle = [6000, 6020, 5950, 5890, 5930, 5945];
    const moves = settle.slice(1).map((s, i) => (s - settle[i]!) * 10);
    expect(moves).toEqual([200, -700, -600, 400, 150]);
    expect(5000 + moves[0]! + moves[1]! + moves[2]!).toBe(3900);
    expect(moves.reduce((a, b) => a + b)).toBe(-550);
    expect(5500 - 550).toBe(4950);
    for (const figure of ['$200', '$700', '$600', '$3,900', '$400', '$150', '55 points', '$550', '$4,950']) expect(text('how-futures-settle-every-day')).toContain(figure);
  });

  it('recovery: gain needed after each loss', () => {
    const script = text('why-big-losses-are-hard-to-recover');
    for (const [loss, words] of [[0.1, 'you need 11.1%'], [0.25, 'gain of 33.3%'], [0.5, 'you need 100%'], [0.75, 'you need 300%']] as const) {
      expect(words).toContain(`${Number(((loss / (1 - loss)) * 100).toFixed(1))}%`);
      expect(script).toContain(words);
    }
  });
});
