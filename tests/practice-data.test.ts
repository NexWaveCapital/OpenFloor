/**
 * The downloadable practice data: the files hold valid prices, they reproduce the figures the
 * backtesting lessons publish, and the answer checker tells the right result from the usual mistakes.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { DOWNLOADS, STARTER_FILE, ZIP_FILE } from '../src/data/practice-bundle';
import { DATASETS, datasetCsv, INDEX_FUTURE } from '../src/data/practice-data';
import { EXERCISES } from '../src/data/practice-exercises';
import { judge, parseAnswer } from '../src/lib/answer-check';
import { readCsv, SESSION_BARS, weekdays, zip } from '../src/lib/practice-data';

const right = (id: string) => EXERCISES.find((e) => e.id === id)!.right.value;
const mistake = (id: string, text: string) => EXERCISES.find((e) => e.id === id)!.mistakes.find((m) => m.note.includes(text))!.value;
const round = (x: number, d = 0) => Number(x.toFixed(d));

describe('practice files', () => {
  it.each(DATASETS.map((d) => [d.id, d] as const))('%s: every row is complete and every column is explained', (id, d) => {
    const table = readCsv(datasetCsv(id));
    expect(table).toHaveLength(d.rows.length);
    expect(d.file).toMatch(/^openfloor-sim-[a-z0-9-]+\.csv$/);
    const explained = d.columns.map(([name]) => name).join(', ');
    if (id === 'companies') expect(explained).toContain('C001 to C400');
    else for (const name of d.header) expect(explained, name).toMatch(new RegExp(`\\b${name}\\b`));
    for (const r of table) {
      for (const [name, cell] of Object.entries(r)) {
        if (id === 'companies' && cell === '') continue;
        if (['Date', 'LastMonth'].includes(name)) expect(cell).toMatch(/^21\d\d-\d\d-\d\d$/);
        else if (!['Time', 'Contract', 'Company', 'StatusAtEnd'].includes(name)) expect(Number.isFinite(Number(cell)) && cell !== '', `${name}: "${cell}"`).toBe(true);
      }
    }
  });
  it.each(['trend', 'random', 'walk', 'sessions'])('%s: the open and close lie between the low and the high', (id) => {
    const bad = readCsv(datasetCsv(id)).filter((r) => {
      const [o, h, l, c] = [r.Open, r.High, r.Low, r.Close].map(Number) as [number, number, number, number];
      return l <= 0 || l > Math.min(o, c) || h < Math.max(o, c) || Number(r.Volume) <= 0;
    });
    expect(bad).toEqual([]);
  });
  it('the open does not give away the rest of the day', () => {
    const t = readCsv(datasetCsv('random')).map((r) => ({ o: Number(r.Open), c: Number(r.Close) }));
    const xs = t.slice(1).map((b, i) => [Math.log(b.o / t[i]!.c), Math.log(b.c / b.o)] as const);
    const m = [0, 1].map((k) => xs.reduce((s, x) => s + x[k]!, 0) / xs.length) as [number, number];
    const cov = xs.reduce((s, x) => s + (x[0] - m[0]) * (x[1] - m[1]), 0);
    const size = [0, 1].map((k) => Math.sqrt(xs.reduce((s, x) => s + (x[k]! - m[k]!) ** 2, 0))) as [number, number];
    expect(Math.abs(cov / (size[0] * size[1]))).toBeLessThan(0.05);
  });
  it('dates are weekdays in order', () => {
    expect(weekdays(6)).toEqual(['2101-01-03', '2101-01-04', '2101-01-05', '2101-01-06', '2101-01-07', '2101-01-10']);
    const dates = readCsv(datasetCsv('puts')).map((r) => r.Date!);
    expect(dates).toEqual([...new Set(dates)].sort());
  });
  it('sessions trade in quarter points and have 78 bars', () => {
    const t = readCsv(datasetCsv('sessions'));
    expect(t).toHaveLength(INDEX_FUTURE.sessions * SESSION_BARS);
    expect(t.every((r) => [r.Open, r.High, r.Low, r.Close].every((x) => Number.isInteger(Number(x) * 4)))).toBe(true);
    expect([t[0]!.Time, t[77]!.Time, t[78]!.Time]).toEqual(['09:30', '15:55', '09:30']);
  });
  it('33 companies fail, and their cells stay empty afterward', () => {
    const failed = readCsv(datasetCsv('company-list')).filter((c) => c.StatusAtEnd === 'Delisted');
    expect(failed).toHaveLength(33);
    const prices = readCsv(datasetCsv('companies'));
    for (const c of failed) for (const r of prices) expect(r[c.Company!] === '').toBe(r.Date! > c.LastMonth!);
  });
});

/** The figures printed in the lessons, which their own tests pin to the same simulations. */
describe('the files give the results of the lessons', () => {
  it('backtesting basics', () => {
    expect(round(right('slow-rule'))).toBe(15_625);
    expect(round(mistake('slow-rule', 'no costs were subtracted'))).toBe(16_525);
    expect(round(mistake('slow-rule', 'from the 51st day'))).toBe(13_585);
    expect(round(right('fast-rule'))).toBe(13_371);
    expect(round(mistake('fast-rule', 'before costs'))).toBe(16_546);
    // The lesson says $58,894; four decimals in the file move it by a dollar.
    expect(Math.abs(mistake('fast-rule', 'second chart') - 58_894)).toBeLessThan(2);
  });
  it('overfitting', () => {
    expect([right('best-of-80'), mistake('best-of-80', 'first part, which')].map((x) => round(x, 2))).toEqual([-0.19, 1.15]);
    expect(EXERCISES.find((e) => e.id === 'best-of-80')!.answer).toMatch(/50 and 140-day pair.*57 of the 80/);
  });
  it('stocks', () => {
    expect([right('losers'), mistake('losers', 'survivors only'), mistake('losers', 'holding every'), mistake('losers', 'holding only')].map((x) => round(x, 1))).toEqual([4.5, 10.7, 6.7, 9.6]);
  });
  it('options', () => {
    expect([right('sell-puts'), mistake('sell-puts', 'full theoretical'), mistake('sell-puts', '20%'), mistake('sell-puts', 'index itself')].map((x) => round(x, 1))).toEqual([6.1, 6.9, 5.2, 8.7]);
  });
  it('futures', () => {
    expect([right('roll'), mistake('roll', 'joining the prices')].map((x) => round(x, 2))).toEqual([-5.84, 0.21]);
    expect(round(right('walk-forward'))).toBe(185);
    expect(EXERCISES.find((e) => e.id === 'walk-forward')!.answer).toContain('20/120, 40/60, 40/60, 40/120, 10/200, 10/200, 10/200 and 40/90');
    expect([right('resample'), mistake('resample', 'middle')].map((x) => round(x, 1))).toEqual([15.5, 7.7]);
    expect(EXERCISES.find((e) => e.id === 'resample')!.answer).toContain('12% of the lists lose money');
  });
  // Not quoted in a lesson. Confirmed with a separate Python program that reads the CSV files.
  it('results found only here', () => {
    expect(round(right('next-open'))).toBe(12_215);
    expect(right('opening-range')).toBe(1046.25);
    expect(mistake('opening-range', 'costs are missing. Subtract')).toBe(1641.25);
    expect(mistake('opening-range', 'five minutes before')).toBe(5115);
  });
});

describe('answer checker', () => {
  it('reads numbers the way people type them', () => {
    expect(['$15,625', '15625.12', ' 15 625 ', '−5.84', '-5.84', '–0.19', '4.5%', '4,5', '15.5R', '15.5 r', '.5', '1,234,567.8'].map(parseAnswer)).toEqual([15_625, 15_625.12, 15_625, -5.84, -5.84, -0.19, 4.5, 4.5, 15.5, 15.5, 0.5, 1_234_567.8]);
    expect(['', 'abc', '12 and 13 or so', '1.2.3', '--5', '1e5'].map(parseAnswer)).toEqual([null, null, null, null, null, null]);
  });
  it.each(EXERCISES.map((e) => [e.id, e] as const))('%s: no two results can be confused', (_id, e) => {
    const all = [e.right, ...e.mistakes].sort((a, b) => a.value - b.value);
    for (let i = 1; i < all.length; i++) {
      expect(all[i]!.value - all[i]!.tolerance, `${all[i - 1]!.value} and ${all[i]!.value}`).toBeGreaterThan(all[i - 1]!.value + all[i - 1]!.tolerance);
    }
    expect(judge(e.right.value, e.right, e.mistakes)?.right).toBe(true);
    for (const m of e.mistakes) expect(judge(m.value, e.right, e.mistakes)).toEqual({ right: false, note: m.note });
    expect(judge(parseAnswer(e.example)!, e.right, e.mistakes)).toBeNull();
  });
  it.each(EXERCISES.map((e) => [e.id, e] as const))('%s: accepts the figure printed in its answer', (_id, e) => {
    const printed = /<strong>(?:About )?([^<]*?)(?: a year| dollars a barrel)?<\/strong>/.exec(e.answer)![1]!;
    expect(judge(parseAnswer(printed)!, e.right, e.mistakes)?.right, printed).toBe(true);
  });
  it('belongs to lessons that link back to it', () => {
    for (const e of EXERCISES) {
      const text = readFileSync(path.resolve(__dirname, `../src/content/lessons/${e.lesson}.mdx`), 'utf8');
      expect(text, e.id).toContain(`/tools/backtesting-practice-data/#${e.id}`);
      for (const id of e.files) expect(DATASETS.some((d) => d.id === id), id).toBe(true);
    }
  });
});

describe('downloads', () => {
  it('the archive holds every file, unchanged', () => {
    const bytes = Buffer.from(DOWNLOADS.find((d) => d.file === ZIP_FILE)!.body as Uint8Array);
    const found = new Map<string, string>();
    let at = 0;
    while (bytes.readUInt32LE(at) === 0x04034b50) {
      const [size, nameLength] = [bytes.readUInt32LE(at + 18), bytes.readUInt16LE(at + 26)];
      const name = bytes.toString('utf8', at + 30, at + 30 + nameLength);
      const start = at + 30 + nameLength;
      found.set(name.replace('openfloor-practice-data/', ''), inflateRawSync(bytes.subarray(start, start + size)).toString('utf8'));
      at = start + size;
    }
    for (const d of DATASETS) expect(found.get(d.file) === datasetCsv(d.id), d.file).toBe(true);
    expect([...found.keys()]).toHaveLength(DATASETS.length + 2);
    expect(found.get('README.txt')).toContain('ALL OF THIS IS SIMULATED');
  });
  it('gives the same archive for the same files', () => {
    const files = [{ name: 'a.txt', text: 'one' }];
    expect(Buffer.from(zip(files)).equals(Buffer.from(zip(files)))).toBe(true);
  });

  const python = ['python3', 'python'].find((p) => spawnSync(p, ['--version']).status === 0);
  it.skipIf(!python)('the Python starter runs and gives the result of the lesson', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'openfloor-'));
    try {
      writeFileSync(path.join(dir, STARTER_FILE), DOWNLOADS.find((d) => d.file === STARTER_FILE)!.body);
      writeFileSync(path.join(dir, 'openfloor-sim-trend-market.csv'), datasetCsv('trend'));
      const out = execFileSync(python!, [path.join(dir, STARTER_FILE)], { encoding: 'utf8' });
      expect(out).toMatch(/Buy and hold\s+\$\s+13,585/);
      expect(out).toMatch(/after costs\s+\$\s+15,625\s+largest drawdown\s+37%\s+changes\s+56/);
    } finally {
      rmSync(dir, { recursive: true });
    }
  });
});
