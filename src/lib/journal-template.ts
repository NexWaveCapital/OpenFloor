/** Columns and formulas of the downloadable trading journal (a CSV that opens in any spreadsheet). */

export interface JournalColumn {
  title: string;
  /** Column of the printed sheet, or false to leave it out there. */
  print: string | false;
  /** Example row. */
  example: string;
  /** Formula for spreadsheet row n, when the column is calculated. */
  formula?: (n: number) => string;
}

export const journalColumns: JournalColumn[] = [
  { title: 'Date', print: 'Date', example: '2026-03-12' },
  { title: 'Market', print: 'Market', example: 'XYZ' },
  { title: 'Long or short', print: 'L / S', example: 'Long' },
  { title: 'Setup', print: 'Setup', example: 'Pullback' },
  { title: 'Planned entry', print: 'Entry', example: '42.10' },
  { title: 'Stop', print: 'Stop', example: '40.60' },
  { title: 'Target', print: 'Target', example: '45.10' },
  { title: 'Quantity', print: 'Size', example: '100' },
  { title: 'Point value (1 for stocks)', print: false, example: '1' },
  { title: 'Actual entry', print: 'Filled at', example: '42.16' },
  { title: 'Actual exit', print: 'Exit', example: '45.05' },
  { title: 'Costs ($)', print: 'Costs', example: '2' },
  { title: 'Planned risk ($)', print: 'Risk $', example: '', formula: (n) => `=IF(OR(E${n}="",F${n}="",H${n}=""),"",ROUND(ABS(E${n}-F${n})*H${n}*I${n},2))` },
  {
    title: 'Result ($)',
    print: 'Result $',
    example: '',
    formula: (n) => `=IF(OR(J${n}="",K${n}="",H${n}=""),"",ROUND(IF(UPPER(LEFT(C${n},1))="S",J${n}-K${n},K${n}-J${n})*H${n}*I${n}-L${n},2))`,
  },
  { title: 'Result (R)', print: 'R', example: '', formula: (n) => `=IF(OR(M${n}="",N${n}=""),"",IF(M${n}=0,"",ROUND(N${n}/M${n},2)))` },
  { title: 'Followed the plan? (Yes or No)', print: 'Plan? Y / N', example: 'Yes' },
  { title: 'Why this trade?', print: false, example: 'Third touch of the rising 20-day average; no earnings for five weeks' },
  { title: 'What did I notice?', print: false, example: 'Wanted to sell early on day two and did not' },
];

export const JOURNAL_ROWS = 200;
const HEADER_ROW = 9;
const FIRST = HEADER_ROW + 1;
const LAST = FIRST + JOURNAL_ROWS - 1;

const summary: [string, string][] = [
  ['Trades', `=COUNT(O${FIRST}:O${LAST})`],
  ['Win rate', `=IF(B2=0,"",ROUND(COUNTIF(O${FIRST}:O${LAST},">0")/B2,3))`],
  ['Total (R)', `=SUM(O${FIRST}:O${LAST})`],
  ['Expectancy (R per trade)', '=IF(B2=0,"",ROUND(B4/B2,2))'],
  ['Average R, plan followed', `=IFERROR(ROUND(AVERAGEIF(P${FIRST}:P${LAST},"Yes",O${FIRST}:O${LAST}),2),"")`],
  ['Average R, plan broken', `=IFERROR(ROUND(AVERAGEIF(P${FIRST}:P${LAST},"No",O${FIRST}:O${LAST}),2),"")`],
];

const cell = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const row = (cells: string[]) => cells.map(cell).join(',');

/** The whole file: a short summary, the header, one example trade and empty rows with formulas. */
export function journalCsv(siteName: string): string {
  const lines = [row([`${siteName}: trading journal`, '', 'Row 10 is an example with hypothetical prices. Overwrite it with your first trade.'])];
  for (const [label, formula] of summary) lines.push(row([label, formula]));
  while (lines.length < HEADER_ROW - 1) lines.push('');
  lines.push(row(journalColumns.map((c) => c.title)));
  for (let n = FIRST; n <= LAST; n++) {
    lines.push(row(journalColumns.map((c) => (c.formula ? c.formula(n) : n === FIRST ? c.example : c.title.startsWith('Point value') ? '1' : ''))));
  }
  // A byte order mark tells Excel that the file is UTF-8.
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}
