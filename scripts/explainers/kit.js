/** Drawing helpers shared by every scene: the frame, the caption band, text, easing and number formats. */
export const W = 1920;
export const H = 1080;
/** The area a scene may draw in, between the title and the caption band. */
export const STAGE = { x: 96, y: 176, w: W - 192, h: 640 };

const BAND = { y: 850, h: 230 };
const SANS = '"Inter Variable"';
const SERIF = '"Source Serif 4 Variable"';

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, p) => a + (b - a) * p;
const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
export const money = (v, digits = 0) =>
  `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
export const signed = (v, digits = 0) => `${v > 0 ? '+' : ''}${money(v, digits)}`;

export function makeKit(ctx, colors, logo) {
  const kit = {
    ctx,
    c: colors,
    text(value, x, y, { size = 40, weight = 500, color = colors.ink, align = 'left', serif = false, alpha = 1 } = {}) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.font = `${weight} ${size}px ${serif ? SERIF : SANS}`;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.fillText(value, x, y);
      ctx.restore();
    },
    width(value, size, weight = 500) {
      ctx.font = `${weight} ${size}px ${SANS}`;
      return ctx.measureText(value).width;
    },
    rect(x, y, w, h, color, { radius = 6, alpha = 1, stroke, lineWidth = 3 } = {}) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.beginPath();
      ctx.roundRect(w < 0 ? x + w : x, h < 0 ? y + h : y, Math.abs(w), Math.abs(h), Math.min(radius, Math.abs(w) / 2, Math.abs(h) / 2));
      if (color) {
        ctx.fillStyle = color;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
      ctx.restore();
    },
    line(points, color, { width = 6, dash = [], alpha = 1 } = {}) {
      if (alpha <= 0 || points.length < 2) return;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.lineJoin = 'round';
      ctx.lineCap = dash.length ? 'butt' : 'round';
      ctx.stroke();
      ctx.restore();
    },
    area(points, color, alpha = 1) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    },
    dot(x, y, r, color, alpha = 1) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = colors.bg;
      ctx.stroke();
      ctx.restore();
    },
    /** A value label with a plain background, so it stays readable over lines. */
    tag(value, x, y, { size = 42, color = colors.ink, align = 'center', alpha = 1 } = {}) {
      const w = kit.width(value, size, 650) + 32;
      const left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
      kit.rect(left, y - size * 0.78, w, size * 1.56, colors.bg, { alpha, radius: 6, stroke: color, lineWidth: 3 });
      kit.text(value, left + w / 2, y + 2, { size, weight: 650, color, align: 'center', alpha });
    },
  };

  const wrap = (value, size, max) => {
    const lines = [''];
    for (const word of value.split(' ')) {
      const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
      if (kit.width(next, size, 550) > max && lines.at(-1)) lines.push(word);
      else lines[lines.length - 1] = next;
    }
    return lines;
  };

  /** Draws one moment of a video: title, scene, caption and progress. */
  kit.frame = (video, scene, starts, t) => {
    const last = video.script.length - 1;
    const beat = Math.min(last, starts.findLastIndex((s) => t >= s));
    /** Progress from 0 to 1 of a movement that begins `delay` seconds into a line and takes `duration`. */
    const on = (index, delay = 0, duration = 1) => ease(clamp((t - starts[index] - delay) / duration));

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, H);
    kit.text(video.title, STAGE.x, 78, { size: 64, weight: 600, serif: true });
    kit.text('Hypothetical numbers, for education only', W - 96, 138, { size: 32, align: 'right', color: colors['ink-subtle'] });
    ctx.drawImage(logo, W - 96 - 64, 46, 64, 64);
    kit.text('OpenFloor Academy', W - 96 - 84, 80, { size: 38, weight: 600, serif: true, align: 'right' });

    scene(kit, on, beat, t);

    ctx.fillStyle = colors['brand-band'];
    ctx.fillRect(0, BAND.y, W, BAND.h);
    const size = 56;
    const lines = wrap(video.script[beat], size, W - 192);
    if (lines.length > 2) throw new Error(`${video.id}: line ${beat + 1} does not fit on two lines.`);
    const middle = BAND.y + (BAND.h - 12) / 2;
    lines.forEach((l, i) =>
      kit.text(l, STAGE.x, middle + (i - (lines.length - 1) / 2) * 76, { size, weight: 550, color: '#fff', alpha: clamp((t - starts[beat]) / 0.35) }),
    );
    ctx.fillStyle = colors.accent;
    ctx.fillRect(0, H - 12, (W * t) / starts.at(-1), 12);
  };
  return kit;
}
