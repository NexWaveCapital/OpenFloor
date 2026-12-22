/**
 * Named, scripted price scenarios for lesson charts. Each is simulated from a fixed seed, so a
 * lesson's figures and the numbers quoted in its text stay in step on every build. Prices are
 * invented and do not depict any real instrument.
 */
import { clockLabels, simulateBars, type Bar, type PathSpec } from '../lib/marketdata';
import { FUTURES_SCENARIOS } from './chart-scenarios-futures';

type Scenario = { spec: PathSpec } | { bars: Bar[] } | { derive: () => Bar[] };

const day = (every: number) => (i: number) => (i % every === 0 ? `Day ${i + 1}` : undefined);

/** Hand-written bars: [open, high, low, close, volume]. */
const hand = (rows: [number, number, number, number, number][], labels?: string[]): Bar[] =>
  rows.map(([o, h, l, c, v], i) => ({ o, h, l, c, v, askVol: Math.round(v * (c >= o ? 0.56 : 0.44)), ...(labels?.[i] ? { label: labels[i] } : {}) }));

/** Shared bars for the split example: about 200 a share before a 2-for-1 split on day 31, about 100 after. */
function splitBars(adjusted: boolean): Bar[] {
  const raw = simulateBars({
    seed: 101,
    bars: 60,
    path: [[0, 92], [20, 98], [30, 101], [45, 104], [59, 109]],
    noise: 1.1,
    wick: 0.9,
    volume: 4_000_000,
    labels: day(10),
  });
  const SPLIT = 30;
  return raw.map((b, i) => {
    const pre = i < SPLIT;
    const k = adjusted ? 1 : pre ? 2 : 1;
    const vk = adjusted ? 1 : pre ? 0.5 : 1;
    const r2 = (n: number) => Math.round(n * k * 100) / 100;
    return { ...b, o: r2(b.o), h: r2(b.h), l: r2(b.l), c: r2(b.c), v: Math.round(b.v * vk), askVol: b.askVol != null ? Math.round(b.askVol * vk) : undefined };
  });
}

export const SCENARIOS: Record<string, Scenario> = {
  /** A steady advance with pullbacks: higher highs and higher lows, then a lower low ends it. */
  'uptrend-swings': {
    spec: {
      seed: 11,
      bars: 70,
      path: [
        [0, 50], [8, 54], [13, 52], [22, 57.5], [27, 55], [36, 61], [41, 58.5], [50, 64], [55, 61.5], [60, 63], [65, 58.5], [69, 59.5],
      ],
      noise: 0.45,
      wick: 0.45,
      volume: 1_200_000,
      volumeBoosts: [[0, 8, 1.15], [14, 22, 1.2], [28, 36, 1.2], [42, 50, 1.1], [61, 66, 1.5]],
      labels: day(10),
    },
  },
  /** Sideways range between support and resistance, a breakout on heavy volume, and a retest. */
  'range-breakout': {
    spec: {
      seed: 7,
      bars: 60,
      path: [
        [0, 40], [5, 43.6], [10, 40.6], [15, 43.7], [20, 40.4], [25, 43.5], [30, 40.7], [35, 43.6], [38, 45.6], [41, 46.4], [44, 45.0],
        [46, 44.9], [50, 46.5], [55, 48.2], [59, 49.5],
      ],
      noise: 0.35,
      wick: 0.4,
      volume: 900_000,
      volumeBoosts: [[36, 40, 2.4], [42, 46, 0.55]],
      labels: day(10),
    },
  },
  /** An advance that stalls in a double top, breaks its neckline and trends down. */
  'double-top': {
    spec: {
      seed: 19,
      bars: 64,
      path: [
        [0, 80], [14, 92], [20, 87.5], [27, 92.2], [33, 87.4], [37, 85], [41, 86.6], [48, 82], [56, 79], [63, 77.5],
      ],
      noise: 0.6,
      wick: 0.65,
      volume: 2_000_000,
      volumeBoosts: [[12, 15, 1.4], [25, 28, 0.75], [34, 37, 1.6]],
      labels: day(10),
    },
  },
  /** Daily bars with a breakaway gap up that holds, and a later gap down that fills. */
  gaps: {
    spec: {
      seed: 23,
      bars: 60,
      path: [
        [0, 30], [18, 31.2], [19, 31], [20, 34.2], [30, 35.5], [38, 36.4], [39, 36.3], [40, 34.6], [46, 35.4], [50, 36.6], [59, 37.4],
      ],
      noise: 0.28,
      wick: 0.3,
      volume: 700_000,
      volumeBoosts: [[20, 21, 3]],
      gaps: [20, 40],
      labels: day(10),
    },
  },
  /** Strong trend, then a choppy sideways stretch where moving averages whipsaw. */
  'trend-then-chop': {
    spec: {
      seed: 31,
      bars: 120,
      path: [
        [0, 100], [45, 118], [52, 115], [58, 119], [64, 114.5], [70, 119.5], [76, 114], [82, 119], [88, 114.5], [94, 118.5], [100, 114.5],
        [108, 109], [119, 104],
      ],
      noise: 0.8,
      wick: 0.7,
      volume: 3_000_000,
      labels: day(20),
    },
  },
  /** One regular session of five-minute bars, 9:30 to 16:00, drifting up and fading late. */
  'session-5m': {
    spec: {
      seed: 5,
      bars: 78,
      path: [
        [0, 4500], [6, 4512], [12, 4504], [24, 4522], [36, 4516], [48, 4528], [60, 4521], [70, 4530], [77, 4518],
      ],
      noise: 2.2,
      wick: 1.8,
      tick: 0.25,
      volume: 9000,
      volumeBoosts: [[0, 5, 2.4], [6, 12, 1.4], [30, 54, 0.65], [70, 77, 1.6]],
      labels: clockLabels(9 * 60 + 30, 5, 12),
    },
  },
  /** A sharp rally, a retracement that pauses near 61.8%, then a resumption. */
  'fib-pullback': {
    spec: {
      seed: 41,
      bars: 60,
      path: [
        [0, 20], [4, 20.4], [20, 30], [30, 24.1], [33, 24.2], [36, 25.6], [46, 29.8], [59, 32.5],
      ],
      noise: 0.3,
      wick: 0.35,
      volume: 500_000,
      labels: day(10),
    },
  },
  /** An uptrend whose last push makes a new high on weaker momentum, then turns down. */
  'momentum-divergence': {
    spec: {
      seed: 47,
      bars: 110,
      path: [
        [0, 60], [30, 70], [40, 67], [62, 74], [74, 71], [90, 74.8], [99, 71], [109, 68],
      ],
      noise: 0.55,
      wick: 0.5,
      volume: 1_500_000,
      labels: day(20),
    },
  },
  /** Quiet, narrowing ranges (a squeeze) followed by a volatility expansion. */
  'squeeze-expansion': {
    spec: {
      seed: 53,
      bars: 90,
      path: [
        [0, 50], [10, 53], [20, 49.5], [30, 52], [40, 50.5], [50, 51.4], [58, 50.9], [62, 51.2], [68, 55], [78, 58.5], [89, 60],
      ],
      noise: 0.5,
      wick: 0.5,
      volume: 1_000_000,
      volumeBoosts: [[44, 62, 0.6], [63, 70, 2]],
      labels: day(15),
    },
  },
  /** Base then rally (demand), later base then drop (supply). */
  'supply-demand': {
    spec: {
      seed: 59,
      bars: 72,
      path: [
        [0, 25], [8, 23], [10, 22.7], [16, 22.8], [22, 26.5], [32, 28.8], [34, 29.1], [40, 29], [46, 25.8], [54, 23.3], [56, 23.5], [64, 27.6], [68, 28.5], [71, 28.1],
      ],
      noise: 0.22,
      wick: 0.25,
      volume: 800_000,
      volumeBoosts: [[17, 21, 1.9], [41, 45, 1.8]],
      labels: day(10),
    },
  },
  /** A rising channel with parallel boundaries, then a break below it. */
  channel: {
    spec: {
      seed: 61,
      bars: 80,
      path: [
        [0, 100.8], [6, 105.1], [12, 103.4], [18, 108.1], [24, 106.4], [30, 111.1], [36, 109.4], [42, 114.1], [48, 112.4], [50, 112.0],
        [54, 109.0], [58, 110.2], [64, 107], [70, 105.5], [79, 103],
      ],
      noise: 0.35,
      wick: 0.4,
      volume: 1_800_000,
      volumeBoosts: [[50, 54, 1.7]],
      labels: day(10),
    },
  },
  /** A range whose upper edge is pierced on light volume, then a fall back through the range. */
  'failed-breakout': {
    spec: {
      seed: 67,
      bars: 56,
      path: [
        [0, 70], [6, 73.5], [12, 70.4], [18, 73.6], [24, 70.5], [30, 73.4], [33, 74.6], [35, 74.3], [38, 72.6], [44, 70.2], [48, 68.6], [55, 67.4],
      ],
      noise: 0.3,
      wick: 0.35,
      volume: 1_100_000,
      volumeBoosts: [[32, 35, 0.6], [37, 44, 1.6]],
      labels: day(10),
    },
  },
  /** A decline that ends in a high-volume selling climax, a base, and a recovery on rising volume. */
  'selling-climax': {
    spec: {
      seed: 71,
      bars: 64,
      path: [
        [0, 58], [10, 55], [18, 53.5], [24, 50.5], [27, 47], [28, 47.8], [32, 49.2], [36, 48.3], [40, 49.4], [44, 48.6], [50, 51.5], [63, 55.5],
      ],
      noise: 0.4,
      wick: 0.45,
      volume: 1_400_000,
      volumeBoosts: [[24, 26, 1.8], [29, 44, 0.65], [46, 52, 1.4]],
      overrides: { 27: { o: 48.5, h: 48.62, l: 46.35, c: 47.95, v: 8_600_000 } },
      labels: day(10),
    },
  },
  /** Hand-drawn single candles used to teach common shapes. */
  'candle-shapes': {
    bars: hand(
      [
        [10, 10.6, 9.9, 10.5, 100], // strong up
        [10.5, 10.6, 9.9, 10.0, 100], // strong down
        [10.2, 10.65, 9.75, 10.21, 100], // doji
        [10.3, 10.42, 9.5, 10.38, 100], // hammer
        [10.1, 10.9, 10.05, 10.16, 100], // shooting star
        [10.4, 10.45, 10.12, 10.18, 100], // engulfing: small down
        [10.12, 10.62, 10.08, 10.58, 100], // engulfing: big up
      ],
    ),
  },

  /** A stock bar series with a 2-for-1 split on day 31, as an unadjusted chart would show it. */
  'split-unadjusted': { derive: () => splitBars(false) },
  /** The same series adjusted for the split: earlier prices halved and volumes doubled. */
  'split-adjusted': { derive: () => splitBars(true) },
  /** Three stalls just under a round-number high at 100, then a breakout to new highs and a retest. */
  'round-number': {
    spec: {
      seed: 61,
      bars: 120,
      path: [
        [0, 84], [20, 95], [27, 99.4], [36, 93.5], [49, 99.6], [58, 95.2], [70, 99.3], [74, 97.6], [78, 101.8], [86, 105.6], [95, 101.1], [104, 104.5], [119, 109.5],
      ],
      noise: 0.9,
      wick: 0.8,
      volume: 2_000_000,
      volumeBoosts: [[76, 80, 2.6], [90, 97, 0.6]],
      labels: day(20),
      overrides: { 27: { h: 99.94 }, 49: { h: 100.36 }, 70: { h: 99.88 } },
    },
  },
  /** A quiet base, an earnings gap up on very heavy volume, and a trend that holds above the gap. */
  'earnings-gap': {
    spec: {
      seed: 67,
      bars: 80,
      path: [
        [0, 47], [12, 49.2], [22, 46.8], [32, 48.6], [39, 49.6], [40, 54.9], [44, 53.4], [52, 56.2], [58, 55.1], [79, 60.4],
      ],
      noise: 0.55,
      wick: 0.5,
      volume: 1_500_000,
      volumeBoosts: [[40, 40, 6], [41, 43, 2.4], [0, 39, 0.85]],
      labels: day(10),
      overrides: { 40: { o: 54.2, h: 55.6, l: 53.55, c: 54.9 } },
    },
  },
  /** An intraday gap up that holds: a busy opening range, a test of VWAP, then a trend all day. */
  'gap-and-go-5m': {
    spec: {
      seed: 71,
      bars: 78,
      path: [
        [0, 53.4], [3, 54], [8, 53.2], [12, 53.5], [15, 54.4], [26, 55.2], [36, 54.8], [50, 55.6], [64, 56.4], [72, 56.7], [77, 56.25],
      ],
      noise: 0.16,
      wick: 0.13,
      volume: 60_000,
      volumeBoosts: [[0, 5, 4], [6, 17, 2], [18, 29, 1.2], [30, 56, 0.6], [66, 77, 1.5]],
      labels: clockLabels(9 * 60 + 30, 5, 12),
      overrides: { 0: { o: 53.4, l: 52.95 } },
    },
  },
  /** An intraday gap up that fails: an early push, a slide below VWAP and the opening range, and a full fill. */
  'gap-fade-5m': {
    spec: {
      seed: 73,
      bars: 78,
      path: [
        [0, 52.7], [3, 53.0], [9, 52.4], [14, 52.2], [20, 51.4], [30, 51.0], [42, 50.3], [48, 49.95], [60, 50.3], [70, 49.9], [77, 49.8],
      ],
      noise: 0.15,
      wick: 0.12,
      volume: 55_000,
      volumeBoosts: [[0, 5, 3.6], [6, 17, 1.8], [18, 29, 1.2], [30, 56, 0.7], [66, 77, 1.4]],
      labels: clockLabels(9 * 60 + 30, 5, 12),
      overrides: { 0: { o: 52.6 } },
    },
  },
  /** A long advance, a decline through the 200-day average, a base, and a recovery: for 50/200-day crosses. */
  'stock-long-trend': {
    spec: {
      seed: 79,
      bars: 460,
      path: [
        [0, 52], [200, 72], [262, 81], [282, 79], [318, 70], [345, 64], [365, 66], [390, 70], [459, 84],
      ],
      noise: 0.9,
      wick: 0.7,
      volume: 3_000_000,
      labels: day(50),
    },
  },
  /** A broad index for relative-strength comparisons: rises, corrects about 9%, then recovers. */
  'index-daily': {
    spec: {
      seed: 83,
      bars: 100,
      path: [[0, 4000], [35, 4240], [55, 3870], [70, 3960], [99, 4230]],
      noise: 14,
      wick: 12,
      volume: 1_000_000,
      labels: day(20),
    },
  },
  /** A stock that holds up while the index corrects, then breaks out before it: rising relative strength. */
  'leader-stock': {
    spec: {
      seed: 89,
      bars: 100,
      path: [[0, 40], [35, 44.5], [55, 43.4], [70, 45.2], [76, 46.6], [99, 51.5]],
      noise: 0.35,
      wick: 0.3,
      volume: 2_000_000,
      volumeBoosts: [[72, 76, 1.8]],
      labels: day(20),
    },
  },
  /** A breakout to a new high on ordinary volume that fails within days, falls back into the base and breaks it. */
  'stock-failed-breakout': {
    spec: {
      seed: 103,
      bars: 90,
      path: [
        [0, 30], [28, 37.4], [38, 35.6], [49, 37.5], [56, 36.3], [61, 37.6], [62, 38.3], [63, 38.5], [65, 37.3], [70, 35.9], [76, 34.6], [82, 35.2], [89, 33.6],
      ],
      noise: 0.3,
      wick: 0.28,
      volume: 1_500_000,
      volumeBoosts: [[50, 63, 0.75], [65, 66, 2.6], [67, 76, 1.4]],
      labels: day(10),
      overrides: { 29: { h: 37.98 }, 49: { h: 37.95 } },
    },
  },
  /** An accelerating advance that ends with a gap to a new high and a key reversal day on the heaviest volume. */
  'key-reversal': {
    spec: {
      seed: 97,
      bars: 70,
      path: [[0, 30], [25, 34], [40, 38.5], [47, 42.6], [48, 43], [52, 40.4], [58, 39.2], [62, 40.6], [69, 37.4]],
      noise: 0.32,
      wick: 0.3,
      volume: 1_200_000,
      volumeBoosts: [[40, 47, 1.6]],
      labels: day(10),
      overrides: { 48: { o: 43.6, h: 44.4, l: 41.4, c: 41.55, v: 6_400_000 } },
    },
  },

  /**
   * One full CME Globex trading day for an equity index future in 30-minute bars, from the 18:00
   * Eastern open to the 17:00 close: a quiet overnight session, a jump on 8:30 economic data, then
   * the busy regular session from 9:30 to 16:00.
   */
  'futures-globex-30m': {
    spec: {
      seed: 107,
      bars: 46,
      path: [
        [0, 6000], [8, 6004.5], [18, 6006], [26, 5997.5], [28, 5999], [29, 6009.5], [30, 6008], [31, 6012], [34, 6024.5], [38, 6017.5], [41, 6021], [43, 6018.25], [45, 6019],
      ],
      noise: 1.6,
      wick: 1.4,
      tick: 0.25,
      volume: 3200,
      volumeBoosts: [[18, 30, 2.2], [29, 29, 2.6], [31, 43, 6], [31, 31, 2.2], [43, 43, 1.5], [44, 45, 1.4]],
      labels: clockLabels(18 * 60, 30, 4),
    },
  },
  /**
   * A regular session in 5-minute bars with a narrow first hour (the initial balance), an upside
   * break of it late in the morning, extensions above it, and value building higher in the afternoon.
   */
  'futures-ib-5m': {
    spec: {
      seed: 109,
      bars: 78,
      path: [
        [0, 6013], [3, 6015.5], [5, 6013.5], [8, 6010], [11, 6015], [13, 6016.5], [16, 6021], [20, 6019], [26, 6025.5], [32, 6023], [44, 6027.5], [56, 6024.5], [66, 6026.5], [77, 6025],
      ],
      noise: 1.1,
      wick: 1.0,
      tick: 0.25,
      volume: 14000,
      volumeBoosts: [[0, 5, 2.2], [6, 11, 1.4], [14, 17, 1.6], [30, 56, 0.7], [70, 77, 1.5]],
      labels: clockLabels(9 * 60 + 30, 5, 12),
      overrides: { 8: { l: 6008.75 } },
    },
  },
  /**
   * A regular session in 5-minute bars where buyers drive a morning rally, then an afternoon push
   * to a marginal new high happens while sellers are the more aggressive side, and the day ends
   * with a decline: for reading delta and cumulative volume delta against price.
   */
  'futures-delta-5m': {
    spec: {
      seed: 113,
      bars: 78,
      path: [
        [0, 6005], [18, 6022], [24, 6019], [36, 6021], [46, 6016.5], [58, 6024.5], [62, 6023.5], [66, 6018], [77, 6011],
      ],
      noise: 1.0,
      wick: 0.9,
      tick: 0.25,
      volume: 14000,
      volumeBoosts: [[0, 5, 2], [30, 50, 0.7], [66, 77, 1.5]],
      aggression: [[0, 17, 0.545], [18, 45, 0.5], [46, 61, 0.48], [62, 77, 0.42]],
      labels: clockLabels(9 * 60 + 30, 5, 12),
    },
  },

  /** Four months of chop, a long advance with pullbacks, then a turn down: for trend-following rules. */
  'trend-cycle': {
    spec: {
      seed: 127,
      bars: 280,
      path: [
        [0, 50], [10, 52], [20, 49.4], [31, 53.4], [36, 52.2], [44, 48.6], [58, 54], [64, 52.4], [74, 49.6], [90, 54.6], [96, 53.2], [118, 60.5],
        [128, 58.8], [152, 67], [164, 64.8], [190, 74], [202, 72.2], [226, 80.5], [236, 78.8], [246, 81.2], [262, 73.5], [279, 68],
      ],
      noise: 0.7,
      wick: 0.6,
      volume: 1_800_000,
      labels: day(25),
    },
  },
  /** Seven swings between two levels, then a break down that does not come back: for mean reversion. */
  'range-then-breakdown': {
    spec: {
      seed: 131,
      bars: 150,
      path: [
        [0, 85], [8, 89], [20, 81.2], [32, 88.6], [44, 81.4], [56, 88.8], [68, 81], [80, 88.2], [92, 81.6], [103, 87.6], [114, 81.4], [120, 79.4],
        [128, 76.5], [138, 72.8], [149, 70.5],
      ],
      noise: 0.8,
      wick: 0.7,
      volume: 1_600_000,
      volumeBoosts: [[115, 124, 1.8]],
      labels: day(15),
    },
  },
  /** Hourly bars in a flat, well-tested range that finally breaks upward: for range trading. */
  'range-hourly': {
    spec: {
      seed: 137,
      bars: 110,
      path: [
        [0, 121], [8, 124.4], [18, 120.3], [30, 124.6], [42, 120.2], [52, 122.4], [58, 120.4], [70, 124.5], [82, 120.4], [91, 124.2], [94, 123.7], [98, 125.8],
        [102, 127], [105, 126.2], [109, 128],
      ],
      noise: 0.35,
      wick: 0.35,
      volume: 140_000,
      volumeBoosts: [[96, 101, 2]],
      labels: (i) => (i % 14 === 0 ? `Day ${i / 7 + 1}` : undefined),
    },
  },
  /** A quiet regular session that swings around its average price all day: for VWAP reversion. */
  'balanced-5m': {
    spec: {
      seed: 139,
      bars: 78,
      path: [
        [0, 5200], [4, 5206], [10, 5197], [17, 5205], [25, 5195.5], [33, 5203], [40, 5208], [48, 5201], [55, 5194.5], [63, 5201.5], [70, 5206], [77, 5201],
      ],
      noise: 1.3,
      wick: 1.1,
      tick: 0.25,
      volume: 11_000,
      volumeBoosts: [[0, 5, 2.2], [6, 12, 1.3], [30, 54, 0.7], [70, 77, 1.5]],
      labels: clockLabels(9 * 60 + 30, 5, 12),
    },
  },

  // Sessions for the advanced futures lessons.
  ...FUTURES_SCENARIOS,
};

const cache = new Map<string, Bar[]>();

/** The bars of a named scenario. Throws for an unknown name, so a typo fails the build. */
export function scenarioBars(name: string): Bar[] {
  const hit = cache.get(name);
  if (hit) return hit;
  const s = SCENARIOS[name];
  if (!s) throw new Error(`Unknown chart scenario "${name}"`);
  const bars = 'bars' in s ? s.bars : 'derive' in s ? s.derive() : simulateBars(s.spec);
  cache.set(name, bars);
  return bars;
}
