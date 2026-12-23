/**
 * One drawing function per video, keyed by its id in src/data/media/explainers.ts. `on(line, delay, seconds)`
 * is the progress of a movement tied to a line of the script. Option values come from the site's own pricing code.
 */
import { blackScholes, daysToYears } from '/src/lib/pricing.ts';
import { STAGE, clamp, lerp, money, signed } from './kit.js';

/** An x-y chart area with a linear scale on both axes. */
function plot({ x, y, w, h, minX, maxX, minY, maxY }) {
  return {
    x: (v) => x + ((v - minX) / (maxX - minX)) * w,
    y: (v) => y + h - ((v - minY) / (maxY - minY)) * h,
    left: x,
    right: x + w,
    top: y,
    bottom: y + h,
  };
}

function marketOrder(k, on) {
  const rows = [
    { side: 'ask', price: 50.03, size: 1200 },
    { side: 'ask', price: 50.02, size: 800, take: [4, 0.6, 2.6, 600] },
    { side: 'ask', price: 50.01, size: 400, take: [3, 0.6, 2.2, 400] },
    { side: 'bid', price: 50.0, size: 600 },
    { side: 'bid', price: 49.99, size: 900 },
    { side: 'bid', price: 49.98, size: 1500 },
  ];
  const mid = 600;
  const rowH = 92;
  const top = STAGE.y + 64;
  const scale = 260 / 1500;
  k.text('Bids (buyers)', mid - 130, STAGE.y + 20, { size: 36, align: 'right', color: k.c.gain, weight: 650 });
  k.text('Asks (sellers)', mid + 130, STAGE.y + 20, { size: 36, color: k.c.loss, weight: 650 });
  rows.forEach((r, i) => {
    const show = on(0, 0.3 + i * 0.15, 0.7);
    const y = top + i * rowH;
    const taken = r.take ? r.take[3] * on(r.take[0], r.take[1], r.take[2]) : 0;
    const left = Math.round(r.size - taken);
    const best = r.price === 50.0 || r.price === 50.01;
    const glow = best ? on(1, 0.2, 0.6) * (1 - on(2, 0, 0.5)) : 0;
    k.rect(mid - 110, y + 6, 220, rowH - 12, k.c['brand-soft'], { alpha: glow });
    k.text(r.price.toFixed(2), mid, y + rowH / 2, { size: 46, weight: 650, align: 'center', alpha: show * (left ? 1 : 0.35) });
    const w = Math.max(0, left * scale) * show;
    if (r.side === 'ask') {
      k.rect(mid + 130, y + 14, w, rowH - 28, k.c['loss-soft']);
      k.rect(mid + 130, y + 14, w, rowH - 28, null, { stroke: k.c.loss, alpha: left ? 1 : 0 });
      k.text(left ? left.toLocaleString('en-US') : 'filled', mid + 150 + w, y + rowH / 2, { size: 40, alpha: show, color: left ? k.c.ink : k.c['ink-subtle'] });
    } else {
      k.rect(mid - 130 - w, y + 14, w, rowH - 28, k.c['gain-soft']);
      k.rect(mid - 130 - w, y + 14, w, rowH - 28, null, { stroke: k.c.gain });
      k.text(left.toLocaleString('en-US'), mid - 150 - w, y + rowH / 2, { size: 40, align: 'right', alpha: show });
    }
  });
  const gapY = top + 3 * rowH;
  k.line([[mid - 420, gapY], [mid + 420, gapY]], k.c['border-strong'], { width: 3, dash: [12, 10], alpha: on(1, 0.2, 0.6) * (1 - on(2, 0, 0.5)) });
  k.tag('spread $0.01', mid + 430, gapY, { size: 34, align: 'left', color: k.c.brand, alpha: on(1, 0.8, 0.6) * (1 - on(2, 0, 0.5)) });

  // The order on the right.
  const x = 1190;
  const panel = on(2, 0.3, 0.8);
  k.rect(x, STAGE.y + 30, 634, 590, k.c['surface-2'], { alpha: panel, stroke: k.c.border, radius: 12 });
  const f1 = 400 * on(3, 0.6, 2.2);
  const f2 = 600 * on(4, 0.6, 2.6);
  k.text('Market order: buy 1,000', x + 40, STAGE.y + 90, { size: 44, weight: 650, alpha: panel });
  k.text(`Still to fill: ${Math.round(1000 - f1 - f2).toLocaleString('en-US')}`, x + 40, STAGE.y + 158, { size: 40, color: k.c['ink-muted'], alpha: panel });
  const fill = (n, price, y, alpha) => {
    k.text(`${Math.round(n)} shares`, x + 40, y, { size: 42, alpha });
    k.text(`at ${price}`, x + 594, y, { size: 42, align: 'right', weight: 650, alpha });
  };
  fill(f1, '$50.01', STAGE.y + 252, on(3, 0.6, 0.5));
  fill(f2, '$50.02', STAGE.y + 322, on(4, 0.6, 0.5));
  const avg = on(5, 0.3, 0.7);
  k.line([[x + 40, STAGE.y + 376], [x + 594, STAGE.y + 376]], k.c['border-strong'], { width: 3, alpha: avg });
  k.text('Average price', x + 40, STAGE.y + 430, { size: 42, alpha: avg });
  k.text(`$${((400 * 50.01 + 600 * 50.02) / 1000).toFixed(3)}`, x + 594, STAGE.y + 430, { size: 50, weight: 700, align: 'right', alpha: avg });
  k.text('Slippage', x + 40, STAGE.y + 500, { size: 42, alpha: on(5, 1.4, 0.7) });
  k.text('0.6 cents a share', x + 594, STAGE.y + 500, { size: 42, weight: 650, align: 'right', color: k.c.loss, alpha: on(5, 1.4, 0.7) });
  k.text('With a limit: 400 shares at $50.01', x + 40, STAGE.y + 574, { size: 35, weight: 600, color: k.c.brand, alpha: on(6, 0.4, 0.7) });
}

/** A path through fixed turning points with small, repeatable wiggles in between. */
function pricePath(turns, wiggle) {
  const out = [];
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const j = Math.max(1, turns.findIndex(([at]) => at >= u));
    const [a, va] = turns[j - 1];
    const [b, vb] = turns[j];
    const p = (u - a) / (b - a);
    const edge = Math.sin(Math.PI * p);
    const noise = (Math.sin(i * 1.7 + wiggle) + Math.sin(i * 0.61 + wiggle * 2)) * 0.22 * edge;
    const [lo, hi] = va < vb ? [va, vb] : [vb, va];
    out.push([u, clamp(lerp(va, vb, p) + noise, lo, hi)]);
  }
  return out;
}

const HOUR_ONE = pricePath([[0, 100], [0.28, 98], [0.75, 104], [1, 102]], 0.4);
const HOUR_TWO = pricePath([[0, 100], [0.34, 104], [0.78, 98], [1, 102]], 1.9);

function candle(k, on) {
  const p = plot({ x: 200, y: STAGE.y + 40, w: 900, h: 560, minX: 0, maxX: 1, minY: 97, maxY: 105 });
  for (const v of [98, 100, 102, 104]) {
    k.line([[p.left, p.y(v)], [p.right, p.y(v)]], k.c.border, { width: 2 });
    k.text(`$${v}`, p.left - 24, p.y(v), { size: 36, align: 'right', color: k.c['ink-muted'] });
  }
  k.text('One hour of trades', p.left, STAGE.y + 8, { size: 36, weight: 650, color: k.c['ink-muted'] });

  const second = on(6, 0.6, 5);
  const showSecond = on(6, 0, 0.5);
  const upTo = 0.28 * on(2, 0.4, 2.8) + 0.47 * on(3, 0.4, 3.2) + 0.25 * on(4, 0.4, 2.4);
  const trace = (path, end, color, alpha) => {
    const seen = path.filter(([u]) => u <= end + 1e-9);
    k.line(seen.map(([u, v]) => [p.x(u), p.y(v)]), color, { width: 6, alpha });
    return seen;
  };
  const started = on(1, 0.3, 0.6);
  const first = trace(HOUR_ONE, upTo, k.c.stocks, 1 - 0.75 * showSecond);
  const now = first.at(-1);
  k.dot(p.x(now[0]), p.y(now[1]), 15, k.c.stocks, started * (1 - showSecond));
  if (showSecond > 0) {
    const seen = trace(HOUR_TWO, second, k.c.futures, 1);
    k.dot(p.x(seen.at(-1)[0]), p.y(seen.at(-1)[1]), 15, k.c.futures, showSecond);
  }

  // The candle, rebuilt from every price seen so far.
  const draw = (cx, seen, alpha, labels) => {
    const prices = seen.map(([, v]) => v);
    const [open, close, hi, lo] = [100, prices.at(-1), Math.max(...prices), Math.min(...prices)];
    const color = close >= open ? k.c.gain : k.c.loss;
    k.line([[cx, p.y(hi)], [cx, p.y(lo)]], color, { width: 8, alpha });
    const top = p.y(Math.max(open, close));
    k.rect(cx - 62, top, 124, Math.max(6, p.y(Math.min(open, close)) - top), color, { alpha, radius: 4 });
    for (const [at, value, label] of labels) {
      const side = label.startsWith('Open') || label.startsWith('Low') ? 1 : -1;
      const gap = 86;
      k.text(`${label} $${value}`, cx + side * gap, p.y(value), { size: 38, weight: 650, align: side > 0 ? 'left' : 'right', alpha: at * alpha });
    }
  };
  const cx = lerp(1510, 1370, showSecond);
  k.text('The candle', cx, STAGE.y + 8, { size: 36, weight: 650, align: 'center', color: k.c['ink-muted'], alpha: 1 - showSecond });
  draw(cx, first, started, [
    [on(1, 0.8, 0.6) * (1 - showSecond), 100, 'Open'],
    [on(2, 3.2, 0.5) * (1 - showSecond), 98, 'Low'],
    [on(3, 3.6, 0.5) * (1 - showSecond), 104, 'High'],
    [on(4, 2.9, 0.5) * (1 - showSecond), 102, 'Close'],
  ]);
  k.text('First hour', cx, STAGE.y + 8, { size: 36, weight: 650, align: 'center', color: k.c.stocks, alpha: showSecond });
  if (showSecond > 0) {
    draw(1660, HOUR_TWO.filter(([u]) => u <= second + 1e-9), showSecond, []);
    k.text('Second hour', 1660, STAGE.y + 8, { size: 36, weight: 650, align: 'center', color: k.c.futures, alpha: showSecond });
  }
  const parts = on(5, 0.4, 0.8) * (1 - showSecond);
  k.text('body', 1510 + 190, p.y(101), { size: 38, color: k.c['ink-muted'], alpha: parts });
  k.line([[1510 + 76, p.y(101)], [1510 + 176, p.y(101)]], k.c['neutral-line'], { width: 3, alpha: parts });
  k.text('wick', 1510 + 190, p.y(103.1), { size: 38, color: k.c['ink-muted'], alpha: parts });
  k.line([[1510 + 18, p.y(103.1)], [1510 + 176, p.y(103.1)]], k.c['neutral-line'], { width: 3, alpha: parts });
}

const PREMIUM = Math.round(blackScholes({ type: 'call', spot: 100, strike: 100, years: daysToYears(30), vol: 0.25, rate: 0.04 }).price * 100) / 100;

function longCall(k, on) {
  const pnl = (s) => (Math.max(0, s - 100) - PREMIUM) * 100;
  const p = plot({ x: 300, y: STAGE.y + 64, w: 1480, h: 490, minX: 86, maxX: 113, minY: -480, maxY: 1000 });
  const shown = on(0, 0.4, 1);
  for (const v of [0, 500, 1000]) {
    k.line([[p.left, p.y(v)], [p.right, p.y(v)]], v ? k.c.border : k.c['neutral-line'], { width: v ? 2 : 4, alpha: shown });
    k.text(v ? signed(v) : '$0', p.left - 24, p.y(v), { size: 36, align: 'right', color: k.c['ink-muted'], alpha: shown });
  }
  for (const v of [90, 95, 100, 105, 110]) k.text(`$${v}`, p.x(v), p.bottom + 40, { size: 36, align: 'center', color: k.c['ink-muted'], alpha: shown });
  k.text('Stock price at expiration', p.right, p.bottom + 88, { size: 32, align: 'right', color: k.c['ink-subtle'], alpha: shown });
  k.text('Profit or loss', 96, STAGE.y, { size: 32, color: k.c['ink-subtle'], alpha: shown });
  k.text('Strike', p.x(100), p.top - 34, { size: 34, align: 'center', color: k.c['ink-muted'], alpha: shown });
  k.line([[p.x(100), p.top], [p.x(100), p.bottom]], k.c['border-strong'], { width: 3, dash: [12, 10], alpha: shown });

  // Where the stock ends, line by line.
  let s = 100;
  s = lerp(s, 99, on(2, 0.3, 0.8));
  s = lerp(s, 88, on(2, 1.4, 2.6));
  s = lerp(s, 101.5, on(3, 0.2, 2.4));
  s = lerp(s, 100 + PREMIUM, on(4, 0.3, 1.4));
  s = lerp(s, 110, on(5, 0.3, 2.2));
  const full = on(6, 0, 1);
  const lowSeen = lerp(100, 86, on(1, 0.4, 1.6));
  const highSeen = lerp(Math.max(100, s), 112.8, full);
  const be = 100 + PREMIUM;
  const zero = p.y(0);
  const loss = [[lowSeen, pnl(lowSeen)], [100, pnl(100)], [Math.min(highSeen, be), pnl(Math.min(highSeen, be))]];
  const begun = on(1, 0.2, 0.4);
  k.area([[p.x(lowSeen), zero], ...loss.map(([a, b]) => [p.x(a), p.y(b)]), [p.x(loss.at(-1)[0]), zero]], k.c['loss-soft'], begun);
  k.line(loss.map(([a, b]) => [p.x(a), p.y(b)]), k.c.loss, { width: 9, alpha: begun });
  if (highSeen > be) {
    k.area([[p.x(be), zero], [p.x(highSeen), p.y(pnl(highSeen))], [p.x(highSeen), zero]], k.c['gain-soft']);
    k.line([[p.x(be), zero], [p.x(highSeen), p.y(pnl(highSeen))]], k.c.gain, { width: 9 });
  }
  const color = pnl(s) > 0.5 ? k.c.gain : pnl(s) < -0.5 ? k.c.loss : k.c.ink;
  const dot = begun * (1 - full);
  k.dot(p.x(s), p.y(pnl(s)), 17, color, dot);
  const label = Math.abs(pnl(s)) < 0.5 ? '$0' : signed(pnl(s));
  k.tag(`Stock ${money(s, 2)}: ${label}`, clamp(p.x(s) - (s > 104 ? 290 : 0), p.left + 260, p.right - 260), p.y(pnl(s)) + (s > 104 ? -30 : -78), { color, alpha: dot });
  k.text('Cost: $302', p.x(93), p.y(480), { size: 60, weight: 650, align: 'center', alpha: on(0, 1.2, 0.8) * (1 - on(1, 0, 0.6)) });
  k.tag('Breakeven $103.02', p.x(be) + 20, zero + 62, { align: 'left', size: 38, alpha: on(5, 0.2, 0.6) });
  k.text('Loses: about 66%', p.x(93), p.y(250), { size: 50, weight: 650, align: 'center', color: k.c.loss, alpha: on(6, 0.6, 0.8) });
  k.text('Gains: about 34%', p.x(104.3), p.y(720), { size: 50, weight: 650, align: 'center', color: k.c.gain, alpha: on(6, 1.2, 0.8) });
}

function timeDecay(k, on) {
  const value = (days) => (days <= 0 ? 0 : blackScholes({ type: 'call', spot: 100, strike: 100, years: daysToYears(days), vol: 0.25, rate: 0.04 }).price);
  const p = plot({ x: 260, y: STAGE.y + 40, w: 1100, h: 510, minX: 30, maxX: 0, minY: 0, maxY: 3.4 });
  for (const v of [0, 1, 2, 3]) {
    k.line([[p.left, p.y(v)], [p.right, p.y(v)]], v ? k.c.border : k.c['neutral-line'], { width: v ? 2 : 4 });
    k.text(`$${v}`, p.left - 24, p.y(v), { size: 36, align: 'right', color: k.c['ink-muted'] });
  }
  for (const d of [30, 21, 14, 7, 0]) k.text(String(d), p.x(d), p.bottom + 38, { size: 36, align: 'center', color: k.c['ink-muted'] });
  k.text('Days left', p.right, p.bottom + 86, { size: 32, align: 'right', color: k.c['ink-subtle'] });
  k.text('Value of the call', 96, STAGE.y, { size: 32, color: k.c['ink-subtle'] });

  let d = 30;
  d = lerp(d, 21, on(1, 0.8, 3.4));
  d = lerp(d, 14, on(2, 0.2, 2));
  d = lerp(d, 7, on(3, 0.2, 2.2));
  d = lerp(d, 1, on(4, 0.2, 1.8));
  d = lerp(d, 0, on(4, 2.6, 1));
  const pts = [];
  for (let x = 30; x > d; x -= 0.1) pts.push([p.x(x), p.y(value(x))]);
  pts.push([p.x(d), p.y(value(d))]);
  const begun = on(0, 0.4, 0.8);
  k.area([[p.left, p.y(0)], ...pts, [p.x(d), p.y(0)]], k.c['options-soft'], begun);
  k.line(pts, k.c.options, { width: 9, alpha: begun });
  for (const [mark, line, delay] of [[14, 2, 2.2], [7, 3, 2.4], [1, 4, 2]]) {
    const a = on(line, delay, 0.4);
    k.dot(p.x(mark), p.y(value(mark)), 11, k.c.options, a);
    k.text(`$${value(mark).toFixed(2)}`, p.x(mark) + 14, p.y(value(mark)) - 44, { size: 40, weight: 650, align: mark === 1 ? 'left' : 'center', alpha: a });
  }
  k.dot(p.x(d), p.y(value(d)), 17, k.c.options, begun);

  // The stock stands still while the clock runs.
  const x = 1440;
  const box = (y, label, val, color = k.c.ink) => {
    k.text(label, x + 60, y, { size: 36, color: k.c['ink-muted'], alpha: begun });
    k.text(val, x + 60, y + 62, { size: 66, weight: 700, color, alpha: begun });
  };
  box(STAGE.y + 60, 'Stock price', '$100.00');
  box(STAGE.y + 220, 'Days left', String(Math.round(d)));
  box(STAGE.y + 380, 'The call is worth', `$${value(d).toFixed(2)}`, k.c.options);

  // One day near the start against one day at the end.
  const cmp = on(5, 0.3, 0.8);
  if (cmp > 0) {
    const early = value(30) - value(29);
    const late = value(1);
    k.tag(`first day: about ${Math.round(early * 100)} cents`, p.x(29.3), p.y(value(29.3)) + 96, { align: 'left', size: 38, color: k.c.options, alpha: cmp });
    k.tag(`last day: ${Math.round(late * 100)} cents`, p.x(1.8), p.y(0.28), { align: 'right', size: 38, color: k.c.loss, alpha: on(5, 1.6, 0.8) });
  }
}

/** Each day is a block from the old balance to the new one, so the picture needs no zero line. */
function dailySettlement(k, on) {
  const steps = [
    { label: 'Start', settle: '6,000', to: 5000, at: [0, 0.6] },
    { label: 'Day 1', settle: '6,020', from: 5000, to: 5200, at: [1, 0.4] },
    { label: 'Day 2', settle: '5,950', from: 5200, to: 4500, at: [2, 0.4] },
    { label: 'Day 3', settle: '5,890', from: 4500, to: 3900, at: [3, 0.4] },
    { label: 'You add', from: 3900, to: 4400, at: [4, 1], color: k.c.stocks },
    { label: 'Day 4', settle: '5,930', from: 4400, to: 4800, at: [5, 0.3] },
    { label: 'Day 5', settle: '5,945', from: 4800, to: 4950, at: [5, 2.2] },
  ];
  const p = plot({ x: 300, y: STAGE.y + 60, w: 1524, h: 440, minX: 0, maxX: 7, minY: 3700, maxY: 5400 });
  const colW = 158;
  k.text('Money in the account', 96, STAGE.y, { size: 34, color: k.c['ink-subtle'] });
  k.text('Price', 96, p.bottom + 112, { size: 34, color: k.c['ink-subtle'] });
  for (const v of [4000, 4500, 5000]) {
    k.line([[p.left - 20, p.y(v)], [p.right, p.y(v)]], k.c.border, { width: 2 });
    k.text(money(v), p.left - 44, p.y(v), { size: 36, align: 'right', color: k.c['ink-muted'] });
  }
  k.line([[p.left - 20, p.y(4000)], [p.right, p.y(4000)]], k.c.loss, { width: 5, dash: [18, 12], alpha: on(3, 0.2, 0.8) });
  k.tag('Minimum $4,000', p.right, p.y(4000), { size: 34, align: 'right', color: k.c.loss, alpha: on(3, 0.6, 0.8) });
  steps.forEach((d, i) => {
    const [line, delay] = d.at;
    const a = on(line, delay, 0.5);
    const grow = on(line, delay + 0.3, 1.2);
    const x = p.x(i + 0.5) - colW / 2;
    const now = d.from ? lerp(d.from, d.to, grow) : d.to;
    const up = d.to >= (d.from ?? d.to);
    const color = d.color ?? (up ? k.c.gain : k.c.loss);
    if (d.from) {
      k.rect(x, p.y(Math.max(d.from, now)), colW, p.y(Math.min(d.from, now)) - p.y(Math.max(d.from, now)), color, { alpha: a, radius: 3 });
      k.text(signed(d.to - d.from), x + colW / 2, p.y((d.from + d.to) / 2) + 1, { size: 34, weight: 650, align: 'center', color: k.c.bg, alpha: on(line, delay + 1.1, 0.4) });
    }
    // The balance carries over to the next step.
    const reach = i < steps.length - 1 ? p.x(i + 1.5) + colW / 2 : x + colW;
    const next = steps[i + 1];
    const carry = next ? on(next.at[0], next.at[1], 0.5) : 0;
    k.line([[x, p.y(now)], [lerp(x + colW, reach, carry), p.y(now)]], k.c.ink, { width: 5, alpha: a });
    const labelY = p.y(now) + (up ? -34 : 36);
    k.rect(x + 12, labelY - 24, colW - 24, 46, k.c.bg, { alpha: a, radius: 0 });
    k.text(money(Math.round(now / 10) * 10), x + colW / 2, labelY, { size: 40, weight: 650, align: 'center', alpha: a });
    k.text(d.label, x + colW / 2, p.bottom + 52, { size: 38, weight: 600, align: 'center', alpha: a });
    if (d.settle) k.text(d.settle, x + colW / 2, p.bottom + 112, { size: 38, align: 'center', color: k.c['ink-muted'], alpha: a });
  });
  k.tag('Total: −$550', p.x(4.5), STAGE.y + 40, { size: 48, color: k.c.loss, alpha: on(6, 0.4, 0.8) });
}

function recovery(k, on) {
  const cases = [
    { loss: 0.1, line: 0 },
    { loss: 0.25, line: 2 },
    { loss: 0.5, line: 3 },
    { loss: 0.75, line: 4 },
  ];
  const need = (l) => l / (1 - l);
  const pct = (v) => `${(v * 100).toFixed(v * 100 < 50 && Math.abs(v * 100 - Math.round(v * 100)) > 0.01 ? 1 : 0)}%`;
  const toCurve = on(5, 0, 0.7);
  const bars = 1 - toCurve;
  if (bars > 0) {
    const p = plot({ x: 300, y: STAGE.y + 70, w: 1524, h: 440, minX: 0, maxX: 4, minY: 0, maxY: 10000 });
    for (const v of [0, 5000, 10000]) {
      k.line([[p.left - 20, p.y(v)], [p.right, p.y(v)]], v === 10000 ? k.c.brand : k.c.border, { width: v === 10000 ? 4 : 2, dash: v === 10000 ? [18, 12] : [], alpha: bars });
      k.text(money(v), p.left - 44, p.y(v), { size: 36, align: 'right', color: k.c['ink-muted'], alpha: bars });
    }
    cases.forEach(({ loss, line }, i) => {
      const a = on(line, 0.3, 0.6) * bars;
      const fall = on(line, i === 0 ? 1.2 : 0.6, 1.2);
      const back = i === 0 ? on(1, 1.6, 1.6) : on(line, 2, 1.5);
      const left = 10000 * (1 - loss * fall);
      const x = p.x(i + 0.5) - 110;
      k.rect(x, p.y(left), 220, p.bottom - p.y(left), k.c.stocks, { alpha: a, radius: 4 });
      k.rect(x, p.y(10000), 220, p.y(left) - p.y(10000), null, { alpha: a * fall, stroke: k.c.loss, radius: 4 });
      if (back > 0) k.rect(x, p.y(left), 220, -(p.y(left) - p.y(left + (10000 - left) * back)), k.c['gain-soft'], { alpha: bars, stroke: k.c.gain, radius: 4 });
      k.text(money(left), x + 110, p.bottom - 44, { size: 40, weight: 650, align: 'center', color: k.c.bg, alpha: a });
      k.text(`Lost ${pct(loss)}`, x + 110, p.bottom + 48, { size: 40, weight: 650, align: 'center', color: k.c.loss, alpha: a * fall });
      k.text(`Needs +${pct(need(loss))}`, x + 110, p.bottom + 106, { size: 40, weight: 650, align: 'center', color: k.c.gain, alpha: bars * (i === 0 ? on(1, 2, 0.6) : on(line, 2.2, 0.6)) });
    });
  }
  if (toCurve > 0) {
    const p = plot({ x: 300, y: STAGE.y + 40, w: 1440, h: 510, minX: 0, maxX: 0.8, minY: 0, maxY: 4 });
    for (const v of [0, 1, 2, 3, 4]) {
      k.line([[p.left, p.y(v)], [p.right, p.y(v)]], v ? k.c.border : k.c['neutral-line'], { width: v ? 2 : 4, alpha: toCurve });
      k.text(`${v * 100}%`, p.left - 24, p.y(v), { size: 36, align: 'right', color: k.c['ink-muted'], alpha: toCurve });
    }
    for (const v of [0.1, 0.25, 0.5, 0.75]) k.text(`${v * 100}%`, p.x(v), p.bottom + 40, { size: 36, align: 'center', color: k.c['ink-muted'], alpha: toCurve });
    k.text('Gain needed', 96, STAGE.y, { size: 34, color: k.c['ink-subtle'], alpha: toCurve });
    k.text('Loss', p.right, p.bottom + 88, { size: 34, align: 'right', color: k.c['ink-subtle'], alpha: toCurve });
    const flat = on(6, 0.4, 1);
    k.rect(p.left, p.top, p.x(0.2) - p.left, p.bottom - p.top, k.c['gain-soft'], { alpha: flat, radius: 0 });
    k.text('Small losses', (p.left + p.x(0.2)) / 2, p.y(3.4), { size: 44, weight: 650, align: 'center', color: k.c.gain, alpha: flat });
    const end = 0.795 * on(5, 0.6, 3);
    const pts = [];
    for (let l = 0; l < end; l += 0.005) pts.push([p.x(l), p.y(need(l))]);
    if (end > 0) pts.push([p.x(end), p.y(need(end))]);
    k.line(pts, k.c.brand, { width: 9 });
    for (const { loss } of cases) {
      const a = clamp((end - loss) / 0.03);
      k.dot(p.x(loss), p.y(need(loss)), 15, k.c.brand, a);
      k.text(`+${pct(need(loss))}`, p.x(loss) - (loss > 0.6 ? 34 : 6), p.y(need(loss)) - (loss > 0.6 ? 14 : 48), { size: 40, weight: 650, align: loss > 0.6 ? 'right' : 'center', alpha: a });
    }
  }
}

export const scenes = {
  'how-a-market-order-fills': marketOrder,
  'how-a-candle-forms': candle,
  'a-long-call-at-expiration': longCall,
  'how-time-decay-works': timeDecay,
  'how-futures-settle-every-day': dailySettlement,
  'why-big-losses-are-hard-to-recover': recovery,
};
