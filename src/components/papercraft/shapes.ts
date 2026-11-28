// Outline helpers for the papercraft preview. They run at build time and return SVG path strings
// or CSS clip-path polygons. Every random choice is seeded, so the page looks the same on every load.
import { rng } from './paperkit.js';

const f = (n: number) => Math.round(n * 10) / 10;

// A mound with a flat base and chunky round lobes (bushes, tree crowns on a stem).
// (x, base) is the left end of the base line; w and h are the size.
export function mound(x: number, base: number, w: number, h: number, lobes = 6, seed = 1) {
  const r = rng(seed);
  const cx = x + w / 2;
  const pts: [number, number][] = [];
  for (let i = 0; i <= lobes; i++) {
    const a = Math.PI - (Math.PI * i) / lobes;
    const k = i === 0 || i === lobes ? 1 : 0.9 + r() * 0.16;
    pts.push([cx + (w / 2) * Math.cos(a) * k, base - h * 0.86 * Math.sin(a) * k]);
  }
  let d = `M${f(x)} ${f(base)} L${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    // push the control point away from the centre: one round lobe per segment
    const nx = mx - cx;
    const ny = my - base;
    const len = Math.hypot(nx, ny) || 1;
    const push = Math.hypot(bx - ax, by - ay) * (0.42 + r() * 0.12);
    d += ` Q${f(mx + (nx / len) * push)} ${f(my + (ny / len) * push)} ${f(bx)} ${f(by)}`;
  }
  return `${d} L${f(x + w)} ${f(base)} Z`;
}

// A round crown made of lobes (a tree crown seen from the front).
export function crown(cx: number, cy: number, rx: number, ry: number, lobes = 7, seed = 1) {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < lobes; i++) {
    const a = (Math.PI * 2 * i) / lobes - Math.PI / 2 + r() * 0.2;
    const k = 0.86 + r() * 0.14;
    pts.push([cx + rx * Math.cos(a) * k, cy + ry * Math.sin(a) * k]);
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i <= lobes; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i % lobes];
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const nx = mx - cx;
    const ny = my - cy;
    const len = Math.hypot(nx, ny) || 1;
    const push = Math.hypot(bx - ax, by - ay) * 0.45;
    d += ` Q${f(mx + (nx / len) * push)} ${f(my + (ny / len) * push)} ${f(bx)} ${f(by)}`;
  }
  return `${d} Z`;
}

// A smooth hill card: a bell curve on a flat base.
export function hill(x: number, base: number, w: number, h: number, lean = 0) {
  const top = base - h;
  return `M${f(x)} ${f(base)} C${f(x + w * (0.26 + lean))} ${f(top)} ${f(x + w * (0.62 + lean))} ${f(top)} ${f(x + w)} ${f(base)} Z`;
}

// A wave card: a row of round scallops on top, a flat base.
export function waves(w: number, h: number, period: number, amp: number, seed = 1) {
  const r = rng(seed);
  const y0 = amp + 2;
  let d = `M0 ${f(h)} L0 ${f(y0)}`;
  for (let x = 0; x < w; x += period) {
    const p = Math.min(period, w - x);
    const a = amp * (0.8 + r() * 0.4);
    d += ` Q${f(x + p * 0.5)} ${f(y0 - a * 2)} ${f(x + p)} ${f(y0)}`;
  }
  return `${d} L${f(w)} ${f(h)} Z`;
}

// A printed region with a torn, wobbly outline (water printed on the ground).
export function blob(points: [number, number][], wobble = 6, seed = 1) {
  const r = rng(seed);
  const out: [number, number][] = [];
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 40));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([ax + (bx - ax) * t + (r() - 0.5) * wobble, ay + (by - ay) * t + (r() - 0.5) * wobble]);
    }
  }
  return 'M' + out.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z';
}

// A torn top and/or bottom edge for an HTML sheet, as a CSS clip-path polygon.
// Teeth are in px, so the tear keeps its size on every screen width.
export function tornClip({ top = true, bottom = true, depth = 7, steps = 48, seed = 1 } = {}) {
  const r = rng(seed);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 100;
    const y = top ? (r() * 0.7 + 0.15) * depth : 0;
    pts.push(`${f(x)}% ${f(y)}px`);
  }
  for (let i = steps; i >= 0; i--) {
    const x = (i / steps) * 100;
    const y = bottom ? (r() * 0.7 + 0.15) * depth : 0;
    pts.push(`${f(x)}% calc(100% - ${f(y)}px)`);
  }
  return `polygon(${pts.join(',')})`;
}

// Inline style that places a piece inside a strip (all numbers in the strip's own units).
export function at(x: number, y: number, w: number, h: number, W: number, H: number) {
  const p = (n: number, d: number) => `${f((n / d) * 1000) / 10}%`;
  return `left:${p(x, W)};top:${p(y, H)};width:${p(w, W)};height:${p(h, H)}`;
}

// Seeded spots inside an ellipse: leaves and berries printed on a crown or a bush.
export function leafSet(seed: number, cx: number, cy: number, rx: number, ry: number, n: number) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    const a = r() * Math.PI * 2;
    const k = Math.sqrt(r()) * 0.72;
    return { x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k, a: Math.round(r() * 180) };
  });
}
