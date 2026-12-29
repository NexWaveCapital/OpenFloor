/** Everything a reader can download from the practice data page: the CSV files, a script and one ZIP with all of it. */
import { site } from '../config/site';
import { zip } from '../lib/practice-data';
import { DATASETS, datasetCsv, FILES_AT } from './practice-data';
import starter from './practice-starter.py?raw';

export const STARTER_FILE = 'openfloor_practice.py';
export const ZIP_FILE = 'openfloor-practice-data.zip';
export const PAGE = '/tools/backtesting-practice-data/';
export const starterHref = FILES_AT + STARTER_FILE;
export const zipHref = FILES_AT + ZIP_FILE;

function readme(): string {
  const wrap = (text: string, indent = '') => {
    const lines = [''];
    for (const word of text.split(' ')) {
      if (lines.at(-1)!.length + word.length + indent.length > 88) lines.push('');
      lines.push(`${lines.pop()} ${word}`.trimStart());
    }
    return lines.map((l) => indent + l).join('\n');
  };
  const files = DATASETS.map((d) => {
    const columns = d.columns.map(([name, text]) => wrap(`${name}: ${text}`, '    ')).join('\n');
    return `${d.file}\n${wrap(`${d.title}. ${d.summary}`, '  ')}\n${wrap(`${d.rows.length.toLocaleString('en-US')} rows, one header row.`, '  ')}\n${columns}`;
  });
  const text = `${site.name}: backtesting practice data

ALL OF THIS IS SIMULATED. Every price, company, trade and date is made up. Nothing here comes from
a real market, and no result says anything about one. For education only, not trading advice.

Exercises and an answer checker:
${new URL(PAGE, import.meta.env.SITE || site.repoUrl).href}

FILES

${files.join('\n\n')}

${STARTER_FILE}
  A short Python script that repeats the worked test of the lesson "Backtesting basics".

FORMAT

  Plain CSV with commas between columns and a point as the decimal mark. If your spreadsheet
  shows everything in one column, use its import function and choose the comma.
  Dates start in 2101 so that nobody mistakes them for real ones.

LICENSE

  The data files are licensed under ${site.contentLicense.label}:
  ${site.contentLicense.url}
  You may share and adapt them for non-commercial use if you credit ${site.name}
  (${site.operator}) and share your version under the same license.
  The Python script is licensed under the MIT License.
`;
  return text.replace(/\n/g, '\r\n');
}

const files = [
  { name: 'README.txt', text: readme() },
  ...DATASETS.map((d) => ({ name: d.file, text: datasetCsv(d.id) })),
  { name: STARTER_FILE, text: starter },
];

const archive = zip(files.map((f) => ({ ...f, name: `openfloor-practice-data/${f.name}` })));

export interface Download {
  file: string;
  type: string;
  body: string | Uint8Array<ArrayBuffer>;
  bytes: number;
}

export const DOWNLOADS: Download[] = [
  ...DATASETS.map((d) => ({ file: d.file, type: 'text/csv; charset=utf-8', body: datasetCsv(d.id) })),
  { file: STARTER_FILE, type: 'text/x-python; charset=utf-8', body: starter },
  { file: ZIP_FILE, type: 'application/zip', body: archive },
].map((d) => ({ ...d, bytes: typeof d.body === 'string' ? Buffer.byteLength(d.body) : d.body.length }));

/** Size for people: "130 KB" or "1.2 MB". */
export function fileSize(file: string): string {
  const d = DOWNLOADS.find((x) => x.file === file);
  if (!d) throw new Error(`Unknown download "${file}"`);
  return d.bytes < 950_000 ? `${Math.max(1, Math.round(d.bytes / 1000))} KB` : `${(d.bytes / 1e6).toFixed(1)} MB`;
}
