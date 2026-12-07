export type Point = [number, number];
export type Palette = readonly [string, string, string];

export const amber = "#F4B85A";
export const violet = "#BE87FF";
export const chalk = "#F5EDDC";
export const floor = 425;
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const ramp = (t: number, a: number, b: number) =>
  clamp((t - a) / (b - a));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);
export const glide = (t: number, a: number, b: number) => ease(ramp(t, a, b));
export const fade = (t: number, a: number, b: number, edge = 0.58) =>
  glide(t, a, a + edge) * (1 - glide(t, b - edge, b));
export const rnd = (n: number) => {
  const x = Math.sin(n * 78.233 + 1.713) * 43758.5453;
  return x - Math.floor(x);
};

export function rect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}

export function line(
  c: CanvasRenderingContext2D,
  points: Point[],
  color: string,
  width = 1,
) {
  c.beginPath();
  c.moveTo(...points[0]);
  for (const point of points.slice(1)) c.lineTo(...point);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

export function cut(
  c: CanvasRenderingContext2D,
  points: Point[],
  fill: string,
  edge?: string,
  width = 1,
) {
  c.beginPath();
  c.moveTo(...points[0]);
  for (const point of points.slice(1)) c.lineTo(...point);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (edge) {
    c.strokeStyle = edge;
    c.lineWidth = width;
    c.stroke();
  }
}

export function oval(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function glow(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
  strength: number,
) {
  c.save();
  c.translate(x, y);
  c.scale(rx, ry);
  const gradient = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.42, color.slice(0, 7) + "49");
  gradient.addColorStop(1, color.slice(0, 7) + "00");
  c.globalAlpha *= strength;
  c.fillStyle = gradient;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

export function mark(
  c: CanvasRenderingContext2D,
  a: Point,
  b: Point,
  color: string,
  width = 1.1,
  seed = 0,
) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const k = rnd(seed) - 0.5;
  line(
    c,
    [
      a,
      [a[0] + dx * 0.29 + k * 2, a[1] + dy * 0.29 - k * 2],
      [a[0] + dx * 0.74 - k * 1.5, a[1] + dy * 0.74 + k],
      b,
    ],
    color,
    width,
  );
  c.save();
  c.globalAlpha *= 0.36;
  line(
    c,
    [
      [a[0] + 2, a[1] + 1.6],
      [b[0] - 2, b[1] + 1.2],
    ],
    color,
    width * 0.6,
  );
  c.restore();
}

export function lettering(
  c: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  size: number,
  color = chalk,
  align: CanvasTextAlign = "center",
  weight = 700,
) {
  c.font = weight + " " + size + "px AgainComic";
  c.textAlign = align;
  c.textBaseline = "alphabetic";
  c.fillStyle = color;
  c.fillText(value, x, y);
}

export function board(
  make: (c: CanvasRenderingContext2D) => void,
  width = 960,
  height = 540,
  scale = 2,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const c = canvas.getContext("2d")!;
  c.scale(scale, scale);
  c.lineCap = "round";
  c.lineJoin = "round";
  make(c);
  return canvas;
}

let grain: HTMLCanvasElement;
export function paperGrain(c: CanvasRenderingContext2D) {
  grain ??= board((g) => {
    for (let i = 0; i < 6800; i++) {
      const x = rnd(i * 5) * 960;
      const y = rnd(i * 5 + 1) * 540;
      const highlight = rnd(i * 5 + 2) > 0.55;
      g.globalAlpha = rnd(i * 5 + 3) * (highlight ? 0.11 : 0.38);
      rect(
        g,
        x,
        y,
        0.45 + rnd(i * 5 + 4) * 2.1,
        0.32 + rnd(i + 7) * 0.9,
        highlight ? "#DDD9C6" : "#000000",
      );
    }
  });
  c.drawImage(grain, 0, 0, 960, 540);
}

export function motes(
  c: CanvasRenderingContext2D,
  t: number,
  x: number,
  y: number,
  w: number,
  h: number,
  color = "#f6dca8",
  count = 32,
) {
  c.save();
  for (let i = 0; i < count; i++) {
    const v = (rnd(11 + i * 7) + t * (0.009 + rnd(i + 75) * 0.018)) % 1;
    const u = rnd(i * 9 + 2);
    const alpha = c.globalAlpha;
    c.globalAlpha *= Math.sin(Math.PI * v) * (0.16 + rnd(i + 4) * 0.4);
    oval(
      c,
      x + u * w + 7 * Math.sin(t * 0.9 + i),
      y + (1 - v) * h,
      0.4 + rnd(i) * 1.35,
      0.3 + rnd(i) * 0.72,
      color,
    );
    c.globalAlpha = alpha;
  }
  c.restore();
}

export function trail(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  power: number,
  seed: number,
  color = chalk,
  count = 10,
) {
  if (power <= 0) return;
  c.save();
  c.globalAlpha *= power;
  for (let i = 0; i < count; i++) {
    const r = 18 + rnd(i + 64) * 33;
    const a = (i / count) * Math.PI * 2 + rnd(i) * 0.22;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    const w = 6 + rnd(i + 29) * 20;
    mark(
      c,
      [x + dx * r, y + dy * r],
      [x + dx * (r + w), y + dy * (r + w)],
      color,
      0.65 + rnd(i + 8),
      seed + i,
    );
  }
  c.restore();
}

export function camera(
  c: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  zoom: number,
  x = 480,
  y = 270,
) {
  c.translate(x, y);
  c.scale(zoom, zoom);
  c.translate(-cx, -cy);
}
