import type { MediaItem } from './types';

/**
 * Short silent videos made for this site. The text below is the whole script: it is drawn on screen by
 * scripts/explainers/render.mjs, printed under the video as its text version, and used for the chapters.
 * After changing a script, a figure or a scene, run that file again so that the video matches.
 * tests/explainers.test.ts recalculates every figure quoted here.
 */
export interface Explainer extends MediaItem {
  player: { type: 'file'; src: string; poster: string };
  /** One line per scene, in order. At most 118 characters, so it fits on two lines of the picture. */
  script: string[];
}

/** Seconds a line stays on screen: time to read it at an easy pace, and never less than five seconds. */
export const beatSeconds = (line: string) => Math.max(5, Math.round((line.length / 15 + 1.8) * 10) / 10);

/** When each line starts, in seconds, followed by the running time. The last line stays two seconds longer. */
export function beatStarts(script: string[]): number[] {
  const starts = [0];
  for (const line of script) starts.push(starts.at(-1)! + beatSeconds(line));
  starts.push(starts.pop()! + 2);
  return starts.map((s) => Math.round(s * 10) / 10);
}

/** Script lines with their start times. Rounded up, so a jump never lands on the end of the line before. */
const chapters = (script: string[]): [string, string][] =>
  script.map((line, i) => {
    const s = Math.ceil(beatStarts(script)[i]!);
    return [`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, line];
  });

type Draft = Omit<Explainer, 'kind' | 'publisher' | 'player' | 'checked' | 'minutes' | 'year' | 'level' | 'chapters'>;

const explainer = (draft: Draft): Explainer => ({
  ...draft,
  kind: 'video',
  publisher: 'openfloor',
  player: { type: 'file', src: `/explainers/${draft.id}.mp4`, poster: `/explainers/${draft.id}.jpg` },
  minutes: Math.max(1, Math.round(beatStarts(draft.script).at(-1)! / 60)),
  year: 2026,
  level: 'beginner',
  checked: 'own',
  chapters: chapters(draft.script),
});

export const explainers: Explainer[] = [
  explainer({
    id: 'how-a-market-order-fills',
    title: 'How a market order fills',
    lessons: [
      'foundations/bid-ask-spread-and-liquidity',
      'foundations/market-limit-and-stop-orders',
      'stocks/stock-order-types',
      'futures/market-depth',
    ],
    summary:
      'A market order to buy 1,000 shares works its way through a small order book. You see where the average price comes from and why it is worse than the price on the screen.',
    points: [
      'The best price is only good for the number of shares waiting there.',
      'Slippage is the gap between the price you saw and the average you paid.',
      'A limit order caps the price, and may leave you with fewer shares.',
    ],
    script: [
      'Buyers wait with their bids. Sellers wait with their asks. Together they make the order book.',
      'The best bid is $50.00 and the best ask is $50.01. The one-cent gap is the spread.',
      'You send a market order to buy 1,000 shares. It takes the cheapest sellers first.',
      'Only 400 shares are for sale at $50.01. They fill, and that price is gone.',
      'The other 600 shares fill one step higher, at $50.02.',
      'Your average price is $50.016. The extra 0.6 cents a share is called slippage.',
      'A limit order at $50.01 would have bought 400 shares and paid no more than that.',
    ],
  }),
  explainer({
    id: 'how-a-candle-forms',
    title: 'How a candle forms',
    lessons: ['technical-analysis/candlestick-basics', 'stocks/candlesticks', 'technical-analysis/chart-types'],
    summary:
      'One hour of trading on the left, and the candle it draws on the right. The last scene shows a different hour that leaves exactly the same candle behind.',
    points: [
      'The open and the close make the body; the high and the low make the wicks.',
      'The color can change many times before the period ends.',
      'A candle does not record which came first, the high or the low.',
    ],
    script: [
      'A candle sums up every trade in one period. Here the period is one hour.',
      'The first trade is at $100. That is the open.',
      'Price drops to $98. That is the low so far, and the candle is red.',
      'Price then climbs to $104, the high of the hour. The candle has turned green.',
      'It slips back, and the last trade is at $102. That is the close.',
      'The body runs from the open to the close. The thin wicks reach the low and the high.',
      'A second hour goes up first and down later. It leaves exactly the same candle.',
    ],
  }),
  explainer({
    id: 'a-long-call-at-expiration',
    title: 'A long call at expiration',
    lessons: ['options/long-calls', 'options/calls-and-puts', 'options/option-buyers-and-sellers', 'options/what-are-options'],
    summary:
      'What one bought call is worth on its last day, at every stock price. It starts with the loss, because that is what happens most of the time.',
    points: [
      'The most you can lose is the premium, and you lose all of it at any price up to the strike.',
      'Being right about the direction is not enough. The stock has to pass the breakeven.',
      'The chance of a profit is below one half.',
    ],
    script: [
      'You buy one call on a $100 stock. The strike is $100 and the cost is $3.02 a share, or $302.',
      'If the stock ends at $100 or lower, the call expires worthless. You lose the full $302.',
      'It makes no difference whether the stock ends at $99 or at $88. The loss stops at $302.',
      'Above $100, the call gains $100 for each $1 the stock rises.',
      'At $103.02 you have only earned back what you paid. This is the breakeven.',
      'At $110 the call is worth $1,000. Take off the $302 it cost and the profit is $698.',
      'A pricing model gives this trade about a 34% chance of a profit. It loses about two times in three.',
    ],
  }),
  explainer({
    id: 'how-time-decay-works',
    title: 'How time decay works',
    lessons: ['options/time-decay', 'options/theta', 'options/intrinsic-and-extrinsic-value'],
    summary:
      'A call option loses its value day by day while the stock does not move at all. The curve starts out gentle and ends steep.',
    points: [
      'An option at the money is all time value, so all of it can disappear.',
      'More than half of the price goes in the first 23 of 30 days, and the rest in the last week.',
      'Sellers collect the decay and carry the risk of a sudden move.',
    ],
    script: [
      'This call has 30 days left. Stock and strike are both $100, so its $3.02 price is all time value.',
      'Now hold the stock still at $100 and let the days pass.',
      'With 14 days left, the call is worth $2.03.',
      'With 7 days left, it is worth $1.42. More than half is gone, and the stock has not moved.',
      'The last week takes the rest. The final day alone takes $0.53.',
      'At 30 days, one day costs about 5 cents. Close to the end, it costs many times more.',
      'The buyer pays this cost. The seller collects it, and takes the risk of a sudden move.',
    ],
  }),
  explainer({
    id: 'how-futures-settle-every-day',
    title: 'How futures settle every day',
    lessons: [
      'futures/mark-to-market',
      'futures/initial-and-maintenance-margin',
      'futures/settlement',
      'risk-management/leverage-and-margin-risk',
    ],
    summary:
      'Five days in a small futures account. Gains and losses move in cash every evening, and one bad day brings a margin call.',
    points: [
      'A futures loss leaves your account the same day, even if you keep the position.',
      'Falling below maintenance margin means adding money or being closed out.',
      'Daily settlement changes when the cash moves. The total stays the same.',
    ],
    script: [
      'You deposit $5,000 and buy 2 Micro E-mini S&P 500 contracts at 6,000. Each point is worth $10.',
      'Day 1 settles at 6,020, up 20 points. The same day, $200 is paid into your account.',
      'Day 2 settles at 5,950, down 70 points. This time $700 is taken out.',
      'Day 3 settles at 5,890. Another $600 goes, and $3,900 is below the $4,000 you must keep.',
      'That is a margin call. You add $500, or the broker may close the position.',
      'Day 4 pays you $400 and day 5 pays $150. You sell at 5,945.',
      'In total you lost 55 points, or $550. You put in $5,500 and have $4,950 left.',
    ],
  }),
  explainer({
    id: 'why-big-losses-are-hard-to-recover',
    title: 'Why big losses are hard to recover',
    lessons: ['risk-management/drawdowns-and-recovery', 'risk-management/risk-per-trade', 'risk-management/position-sizing'],
    summary:
      'A 10 percent loss needs an 11 percent gain to repair. A 50 percent loss needs 100 percent. The picture shows why most risk rules exist.',
    points: [
      'After a loss, the same percentage gain works on a smaller amount.',
      'Up to about 20 percent the extra work is small. After 30 percent it grows fast.',
      'Small risk per trade keeps you on the flat part of the curve.',
    ],
    script: [
      'An account of $10,000 loses 10%. That leaves $9,000.',
      'A 10% gain on $9,000 is only $900. To get back to $10,000 you need 11.1%.',
      'Lose 25% and you need a gain of 33.3%.',
      'Lose 50% and you need 100%. You have to double what is left.',
      'Lose 75% and you need 300%.',
      'Put on one chart, the curve starts flat and then turns steeply upward.',
      'Risking a small part of the account on each trade keeps you on the flat side.',
    ],
  }),
];
