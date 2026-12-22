/** The drawdown simulator, the journal template and the pre-trade checklist. */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { preTradeChecklist } from '../src/data/checklist';
import { tools } from '../src/data/tools';
import { JOURNAL_ROWS, journalColumns, journalCsv } from '../src/lib/journal-template';
import { axisDollars, runSimulator } from '../src/lib/simulator';

const src = path.resolve(__dirname, '../src');

/** Splits a CSV with quoted cells into rows. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [[]];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') rows.at(-1)!.push(cell), (cell = '');
    else if (c === '\r') continue;
    else if (c === '\n') rows.at(-1)!.push(cell), rows.push([]), (cell = '');
    else cell += c;
  }
  return rows.slice(0, -1);
}

describe('drawdown simulator', () => {
  const input = { winRate: 0.45, payoff: 1.6, risk: 0.01, trades: 250, ruinAt: 0.5, account: 10_000, seed: 7 };
  it('gives the same answer for the same settings', () => {
    expect(runSimulator(input)).toEqual(runSimulator(input));
  });
  it('labels a winning, a risky and a losing strategy', () => {
    const { out, series, explain } = runSimulator(input);
    expect(out.expectancy).toBe('+0.17R');
    expect(out.ruinLabel).toBe('50%');
    expect(series).toHaveLength(3);
    expect(series[0]!.points[0]).toEqual([0, 10_000]);
    expect(series[0]!.points.at(-1)![0]).toBe(250);
    expect(explain).toContain('profitable on average');
    expect(runSimulator({ ...input, risk: 0.05 }).explain).toContain('a large share of accounts reached your ruin level');
    const losing = runSimulator({ ...input, winRate: 0.3 });
    expect(losing.out.expectancy).toBe('−0.22R');
    expect(losing.explain).toContain('no choice of risk per trade');
  });
  it('shortens axis labels', () => {
    expect([950, 12_500, 2_000_000, 3.2e9].map(axisDollars)).toEqual(['$950', '$12.5k', '$2M', '$3.2B']);
  });
});

describe('trading journal template', () => {
  const rows = parseCsv(journalCsv('Test site').slice(1));
  it('starts with a byte order mark and has every column in every row', () => {
    expect(journalCsv('Test site').charCodeAt(0)).toBe(0xfeff);
    expect(rows[8]).toEqual(journalColumns.map((c) => c.title));
    expect(rows).toHaveLength(9 + JOURNAL_ROWS);
    for (const r of rows.slice(9)) expect(r).toHaveLength(journalColumns.length);
  });
  it('points its formulas at the columns their names say', () => {
    const column = (title: string) => String.fromCharCode(65 + journalColumns.findIndex((c) => c.title === title));
    expect([column('Planned entry'), column('Stop'), column('Quantity'), column('Point value (1 for stocks)')].join('')).toBe('EFHI');
    expect([column('Actual entry'), column('Actual exit'), column('Costs ($)')].join('')).toBe('JKL');
    expect([column('Planned risk ($)'), column('Result ($)'), column('Result (R)'), column('Followed the plan? (Yes or No)')].join('')).toBe('MNOP');
    expect(rows[9]![12]).toContain('E10-F10');
    expect(rows.at(-1)![14]).toContain(`N${9 + JOURNAL_ROWS}/M${9 + JOURNAL_ROWS}`);
  });
});

describe('tool and checklist links', () => {
  it('lead to pages that exist', () => {
    const links = [...tools.map((t) => t.href), ...preTradeChecklist.flatMap((g) => g.items.flatMap((i) => (i.href ? [i.href] : [])))];
    const missing = links.filter((href) => {
      const slug = href.replace(/^\/|\/$/g, '');
      return ![`pages/${slug}.astro`, `pages/${slug}/index.astro`, `content/lessons/${slug}.mdx`].some((f) => existsSync(path.join(src, f)));
    });
    expect(missing).toEqual([]);
  });
});
