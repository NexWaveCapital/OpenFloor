/**
 * Simulated sessions for the advanced futures lessons. The instrument is the same hypothetical stock
 * index future as elsewhere: about 6,000, with a 0.25-point tick. Every number a lesson quotes is
 * computed from these bars; tests/futures-advanced.test.ts pins the figures.
 */
import { clockLabels, type PathSpec } from '../lib/marketdata';

/** Regular session from 9:30 a.m. in 5-minute bars, labelled on the half hour marks that fit. */
const session = clockLabels(9 * 60 + 30, 5, 12);
const TICK = 0.25;
/** Typical U-shaped volume of a regular session in 78 five-minute bars. */
const U_SHAPE: [number, number, number][] = [[0, 5, 2.2], [6, 11, 1.4], [30, 53, 0.7], [70, 77, 1.5]];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

/** Shared by the two sessions that test the same level, a prior-day high of 6,020. */
export const FAILED_BREAK_LEVEL = 6020;

export const FUTURES_SCENARIOS: Record<string, { spec: PathSpec }> = {
  /**
   * Five regular sessions in 30-minute bars (13 a day): three days of balance, a breakout day that
   * trends, and a fifth day that balances at the higher prices.
   */
  'futures-week-30m': {
    spec: {
      seed: 211,
      bars: 65,
      path: [
        [0, 5996], [3, 6004], [7, 5990], [12, 5998],
        [13, 6001], [16, 6008], [20, 5994], [25, 6000],
        [26, 5997], [29, 5988], [33, 6003], [38, 6005],
        [39, 6006], [41, 6009], [43, 6016], [46, 6027], [48, 6031], [51, 6040],
        [52, 6041], [55, 6047], [58, 6037], [61, 6045], [64, 6042],
      ],
      noise: 2.6,
      wick: 2.8,
      tick: TICK,
      volume: 62_000,
      volumeBoosts: [0, 13, 26, 39, 52].flatMap((d) => [[d, d + 1, 1.8], [d + 5, d + 8, 0.65], [d + 12, d + 12, 1.5]] as [number, number, number][]).concat([[42, 51, 1.5]]),
      labels: (i) => (i % 13 === 0 ? DAYS[i / 13] : undefined),
    },
  },
  /**
   * Two regular sessions in 5-minute bars. The first is balanced. The second opens above the first
   * day's value area, is accepted back inside it, and travels to the other side.
   */
  'futures-two-day-5m': {
    spec: {
      seed: 223,
      bars: 156,
      path: [
        [0, 5992], [8, 6001], [20, 5986], [32, 5998], [44, 5981], [56, 5995], [66, 5984], [77, 5991],
        [78, 6005], [82, 6006.5], [88, 5999], [92, 5996], [100, 5997], [104, 5995], [116, 5988], [124, 5990.5], [138, 5982], [146, 5979], [155, 5982],
      ],
      noise: 1.3,
      wick: 1.2,
      tick: TICK,
      volume: 13_000,
      gaps: [78],
      volumeBoosts: [...U_SHAPE, ...U_SHAPE.map(([a, b, m]) => [a + 78, b + 78, m] as [number, number, number])],
      labels: (i) => (i === 0 ? 'Day 1' : i === 78 ? 'Day 2' : i % 26 === 0 ? session((i % 78) - ((i % 78) % 12)) : undefined),
    },
  },
  /** A trend day: an early drive, shallow pullbacks that hold above VWAP, and a close near the high. */
  'futures-trend-day-5m': {
    spec: {
      seed: 227,
      bars: 78,
      path: [
        [0, 6002], [5, 6008], [9, 6005.5], [16, 6014], [21, 6011.5], [30, 6020], [38, 6017.5], [48, 6025], [54, 6023], [66, 6033], [70, 6031.5], [77, 6037],
      ],
      noise: 1.0,
      wick: 0.9,
      tick: TICK,
      volume: 15_000,
      volumeBoosts: U_SHAPE,
      aggression: [[0, 77, 0.525]],
      labels: session,
    },
  },
  /** A push above the prior-day high of 6,020 that draws heavy buying, stalls, and falls back through it. */
  'futures-failed-break-5m': {
    spec: {
      seed: 229,
      bars: 78,
      path: [
        [0, 6006], [6, 6010], [10, 6007], [17, 6016], [21, 6018.5], [23, 6022.5], [25, 6023.5], [27, 6021], [28, 6018.5], [34, 6012], [40, 6014], [50, 6004], [60, 6007], [77, 6001],
      ],
      noise: 0.9,
      wick: 0.8,
      tick: TICK,
      volume: 14_000,
      volumeBoosts: [...U_SHAPE, [22, 25, 1.9], [27, 30, 1.6]],
      aggression: [[0, 21, 0.52], [22, 25, 0.6], [26, 34, 0.42], [35, 77, 0.48]],
      labels: session,
    },
  },
  /** The same level a different day: price dips back below it, then the breakout succeeds. */
  'futures-break-holds-5m': {
    spec: {
      seed: 233,
      bars: 78,
      path: [
        [0, 6009], [6, 6012], [11, 6010], [18, 6017], [22, 6021.5], [25, 6022.5], [27, 6019.25], [29, 6019.75], [32, 6023.5], [40, 6028], [46, 6026], [58, 6033], [66, 6031], [77, 6035],
      ],
      noise: 0.8,
      wick: 0.8,
      tick: TICK,
      volume: 14_000,
      volumeBoosts: [...U_SHAPE, [21, 25, 1.4], [30, 34, 1.5]],
      aggression: [[0, 25, 0.53], [26, 29, 0.47], [30, 77, 0.525]],
      labels: session,
    },
  },
  /** Selling runs into a large passive buyer near 5,990 three times; price stops falling, then turns up. */
  'futures-absorption-5m': {
    spec: {
      seed: 239,
      bars: 78,
      path: [
        [0, 6010], [6, 6006], [10, 6008], [18, 5998], [24, 5991.5], [27, 5994], [31, 5991.25], [34, 5993.5], [38, 5991.25], [42, 5995], [50, 6002], [55, 6000], [66, 6008], [77, 6007],
      ],
      noise: 0.8,
      wick: 0.8,
      tick: TICK,
      volume: 13_000,
      volumeBoosts: [...U_SHAPE, [22, 25, 1.8], [29, 32, 2.6], [36, 39, 2.6]],
      aggression: [[0, 21, 0.46], [22, 39, 0.37], [40, 54, 0.55], [55, 77, 0.51]],
      labels: session,
    },
  },
  /** Three pushes to slightly higher highs, each on less volume and with less buying behind it. */
  'futures-three-pushes-5m': {
    spec: {
      seed: 241,
      bars: 78,
      path: [
        [0, 6000], [14, 6013], [20, 6008], [31, 6016], [38, 6011.5], [48, 6018], [54, 6013], [60, 6008.5], [66, 6010], [77, 6003],
      ],
      noise: 0.9,
      wick: 0.8,
      tick: TICK,
      volume: 14_000,
      volumeBoosts: [[0, 5, 1.9], [6, 14, 1.7], [21, 31, 1.0], [32, 48, 0.55], [49, 60, 1.1], [70, 77, 1.5]],
      aggression: [[0, 14, 0.58], [15, 20, 0.46], [21, 31, 0.545], [32, 38, 0.47], [39, 48, 0.515], [49, 77, 0.45]],
      labels: session,
    },
  },
  /** A lower price low at midday while cumulative delta makes a higher low, then a rally. */
  'futures-cvd-bull-5m': {
    spec: {
      seed: 251,
      bars: 78,
      path: [
        [0, 6008], [10, 6000], [20, 5990], [28, 5996], [34, 5994], [42, 5987.5], [47, 5992], [52, 5991], [62, 6000], [70, 5998], [77, 6003],
      ],
      noise: 0.9,
      wick: 0.9,
      tick: TICK,
      volume: 14_000,
      volumeBoosts: [[0, 5, 2], [6, 20, 1.4], [34, 42, 0.7], [43, 47, 1.3], [70, 77, 1.5]],
      aggression: [[0, 20, 0.42], [21, 28, 0.56], [29, 42, 0.485], [43, 77, 0.545]],
      labels: session,
    },
  },
  /** Cumulative delta falls for hours while price keeps climbing: a divergence that never pays off. */
  'futures-cvd-persist-5m': {
    spec: {
      seed: 257,
      bars: 78,
      path: [
        [0, 6000], [12, 6009], [18, 6006.5], [26, 6012], [32, 6010], [42, 6016], [48, 6014], [58, 6020.5], [64, 6018.5], [77, 6026],
      ],
      noise: 0.9,
      wick: 0.9,
      tick: TICK,
      volume: 13_000,
      volumeBoosts: U_SHAPE,
      aggression: [[0, 12, 0.57], [13, 26, 0.49], [27, 58, 0.475], [59, 77, 0.485]],
      labels: session,
    },
  },
  /** About six months of daily bars: an advance with pullbacks, a sideways month, and a second leg up. */
  'futures-daily': {
    spec: {
      seed: 263,
      bars: 140,
      path: [
        [0, 5600], [12, 5690], [18, 5640], [32, 5800], [39, 5735], [54, 5905], [62, 5830], [70, 5890], [78, 5810], [88, 5880], [96, 5825],
        [112, 6010], [119, 5945], [134, 6090], [139, 6075],
      ],
      noise: 24,
      wick: 22,
      tick: TICK,
      volume: 1_500_000,
      labels: (i) => (i % 20 === 0 ? `Day ${i + 1}` : undefined),
    },
  },
};
