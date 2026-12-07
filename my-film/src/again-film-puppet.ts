import {
  amber,
  chalk,
  cut,
  floor,
  glow,
  line,
  mark,
  mix,
  oval,
  ramp,
  rnd,
  violet,
} from "./again-film-art";
import type { Point } from "./again-film-art";

type Surface = CanvasRenderingContext2D;
export type Pose = {
  hip: Point;
  shoulder: Point;
  nearFoot: Point;
  farFoot: Point;
  nearHand: Point;
  farHand: Point;
  lean: number;
  mood: number;
  gaze?: number;
  relief?: number;
};

const neutral: Pose = {
  hip: [-6, -81],
  shoulder: [0, -141],
  nearFoot: [13, -4],
  farFoot: [-20, -4],
  nearHand: [22, -76],
  farHand: [-10, -78],
  lean: 0,
  mood: 0,
};

const lerpPoint = (a: Point, b: Point, t: number): Point => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];
export const pose = (overrides: Partial<Pose> = {}): Pose => ({
  ...neutral,
  ...overrides,
});

export function blend(a: Pose, b: Pose, t: number): Pose {
  return {
    hip: lerpPoint(a.hip, b.hip, t),
    shoulder: lerpPoint(a.shoulder, b.shoulder, t),
    nearFoot: lerpPoint(a.nearFoot, b.nearFoot, t),
    farFoot: lerpPoint(a.farFoot, b.farFoot, t),
    nearHand: lerpPoint(a.nearHand, b.nearHand, t),
    farHand: lerpPoint(a.farHand, b.farHand, t),
    lean: mix(a.lean, b.lean, t),
    mood: mix(a.mood, b.mood, t),
    gaze: mix(a.gaze ?? 0, b.gaze ?? 0, t),
    relief: mix(a.relief ?? 0, b.relief ?? 0, t),
  };
}

export function gait(time: number, speed: number): Pose {
  const phase = ((time % 1) + 1) % 1;
  const width = mix(31, 68, speed);
  const lift = mix(15, 48, speed);
  function foot(offset: number): Point {
    const cycle = (phase + offset) % 1;
    if (cycle < 0.51) return [mix(width, -width, cycle / 0.51), -4];
    const swing = (cycle - 0.51) / 0.49;
    return [mix(-width, width, swing), -4 - Math.sin(Math.PI * swing) * lift];
  }
  const shift = Math.sin(phase * Math.PI * 4);
  const swing = Math.cos(Math.PI * 2 * phase);
  const hip: Point = [-9, -78 - shift * (2 + speed * 3)];
  const shoulder: Point = [8 + speed * 17, -139 - shift * (2.5 + speed * 4)];
  return pose({
    hip,
    shoulder,
    nearFoot: foot(0),
    farFoot: foot(0.5),
    nearHand: [14 - swing * (25 + speed * 25), -87 - swing * speed * 25],
    farHand: [9 + swing * (25 + speed * 25), -85 + swing * speed * 26],
    lean: 0.08 + speed * 0.13 + shift * 0.018,
    mood: 0.24 + speed * 0.32,
  });
}

export function lifting(
  gripX: number,
  barY: number,
  amount: number,
  mood: number,
): Pose {
  return pose({
    hip: [mix(-25, -5, amount), mix(-46, -89, amount)],
    shoulder: [mix(17, 5, amount), mix(-85, -145, amount)],
    nearFoot: [14, -4],
    farFoot: [-16, -4],
    nearHand: [gripX, barY - floor],
    farHand: [gripX - 9, barY - floor + 2],
    lean: mix(0.29, -0.06, amount),
    mood,
    gaze: mix(7, -2, amount),
  });
}

function joint(a: Point, b: Point, length: number, direction: number): Point {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const distance = Math.max(1, Math.hypot(dx, dy));
  const span = Math.sqrt(Math.max(6, length ** 2 - distance ** 2 * 0.25));
  return [
    (a[0] + b[0]) / 2 + (direction * dy * span) / distance,
    (a[1] + b[1]) / 2 - (direction * dx * span) / distance,
  ];
}

function strip(
  c: Surface,
  a: Point,
  b: Point,
  w: number,
  fill: string,
  edge: string,
  seed: number,
  shadow: boolean,
) {
  const length = Math.max(1, Math.hypot(b[0] - a[0], b[1] - a[1]));
  c.save();
  c.translate(...a);
  c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
  const r = w / 2;
  const outline: Point[] = [
    [-r * 0.48, -r * 0.6],
    [0.1, -r],
    [length * 0.59, -r * 0.76],
    [length, -r * 0.82],
    [length + r * 0.7, -r * 0.33],
    [length + r * 0.72, r * 0.37],
    [length, r * 0.77],
    [length * 0.44, r * 0.95],
    [-r * 0.54, r * 0.54],
  ];
  if (!shadow) {
    c.save();
    c.translate(1.8, 2.2);
    cut(c, outline, "#150E12");
    c.restore();
  } else {
    cut(c, outline, "#000000", "#804CC09A", 5.6);
  }
  cut(c, outline, fill, edge, shadow ? 1.45 : 1.15);
  mark(
    c,
    [3, -r * 0.42],
    [length - 2, -r * 0.28],
    shadow ? "#B478F579" : "#FFDC94A1",
    0.63,
    seed,
  );
  for (let i = 0; i < Math.min(5, length / 7); i++) {
    const x = ((i + 1) * length) / 6;
    line(
      c,
      [
        [x - 2, r * 0.46],
        [x + 1, r * 0.16],
      ],
      shadow ? "#7F4CAC6D" : "#85584083",
      0.55,
    );
  }
  c.restore();
}

export function ribbon(
  c: Surface,
  x: number,
  y: number,
  w: number,
  h: number,
  count = 5,
) {
  for (let i = 0; i < count; i++) {
    const dx = (i / 5) * w;
    const dw = w / 5 + 1.5;
    cut(
      c,
      [
        [x + dx - 1, y - h * 0.49],
        [x + dx + dw, y - h * 0.49 - rnd(i) * 1.2],
        [x + dx + dw - 1.7, y + h * 0.47],
        [x + dx - 2, y + h * 0.52],
      ],
      i % 2 ? "#DDD3BF" : "#F0E8D2",
      "#75695F",
      0.65,
    );
    for (let j = 0; j < 4; j++) {
      const yy = y - h * 0.32 + (j / 4) * h * 0.75;
      line(
        c,
        [
          [x + dx + 0.7, yy],
          [x + dx + dw - 1.4, yy + h * 0.035],
        ],
        "#AD988481",
        0.48,
      );
    }
  }
}

function face(c: Surface, p: Pose, time: number, isShadow: boolean) {
  const headX = p.shoulder[0] + 9;
  const headY = p.shoulder[1] - 24.5;
  c.save();
  c.translate(headX, headY);
  c.rotate(p.lean);
  c.scale(1 + Math.max(0, p.mood) * 0.065, 1 - Math.max(0, p.mood) * 0.052);
  const outline: Point[] = Array.from({ length: 43 }, (_, i) => {
    const theta = (i / 43) * Math.PI * 2;
    const radius = 35.5 + (rnd(i + 39) - 0.5) * 1.9;
    return [Math.cos(theta) * radius, Math.sin(theta) * radius];
  });
  if (isShadow) {
    glow(c, 0, 0, 59, 59, violet, 0.22);
    cut(c, outline, "#000000", "#BE87FF3D", 7.8);
    cut(c, outline, "#000000", violet, 1.65);
    line(c, outline.slice(19, 36), "#DAB7FF8C", 0.65);
    cut(
      c,
      [
        [3, -6],
        [13, -3],
        [7, -1],
        [3, -2],
      ],
      violet,
    );
    cut(
      c,
      [
        [18, -3],
        [27, -6],
        [26, -2],
        [18, -1],
      ],
      violet,
    );
  } else {
    c.save();
    c.translate(3, 4.5);
    cut(c, outline, "#30202A", "#17121A", 1.5);
    c.restore();
    cut(c, outline, amber, "#734A36", 1.3);
    c.save();
    c.clip();
    const shade = c.createLinearGradient(-23, -25, 38, 41);
    shade.addColorStop(0, "#FFE8AF90");
    shade.addColorStop(0.57, "#F4B85A00");
    shade.addColorStop(1, "#925134B3");
    c.fillStyle = shade;
    c.fillRect(-40, -40, 80, 80);
    for (let i = 0; i < 32; i++) {
      const y = -32 + i * 2.2;
      const x = -36 + rnd(i + 123) * 16;
      const width = 10 + rnd(i + 172) * 44;
      line(
        c,
        [
          [x, y],
          [x + width * 0.49, y - 0.7],
          [x + width, y - 1.4],
        ],
        i % 3 ? "#FFF0B73F" : "#9F623E3F",
        0.63,
      );
    }
    c.restore();
    const wobble = Math.floor(time * 9);
    const accent = outline.slice(19, 37);
    line(c, accent, "#FFE5B69F", 0.95);
    line(
      c,
      outline
        .slice(3, 13)
        .map(
          ([x, y], i): Point => [
            x + (rnd(wobble * 10 + i) - 0.5) * 1.3,
            y - 1.5,
          ],
        ),
      "#FFE0A073",
      0.65,
    );
    const blinkPhase = (time + 0.73 + Math.floor(time / 8.1) * 0.29) % 4.06;
    const blink = blinkPhase > 3.92 ? 0.24 : 1;
    const ink = "#302028";
    const eyeY = (p.gaze ?? 0) + 1;
    oval(c, 5, eyeY, 2.55, 2.55 * blink, ink);
    oval(c, 21, eyeY + 0.5, 2.45, 2.45 * blink, ink);
    line(
      c,
      [
        [-0.5, -11 - p.mood * 6 + eyeY * 0.4],
        [10.6, -9 + p.mood * 3 + eyeY * 0.4],
      ],
      ink,
      2.3,
    );
    line(
      c,
      [
        [16, -9 + p.mood * 3 + eyeY * 0.4],
        [25.5, -11 - p.mood * 5 + eyeY * 0.4],
      ],
      ink,
      2.3,
    );
    c.beginPath();
    c.moveTo(7, 15 + p.mood * 2);
    c.quadraticCurveTo(
      14,
      16 - Math.abs(p.mood) * 4.8 + (p.relief ?? 0) * 6.2,
      22,
      14 + Math.abs(p.mood) * 2,
    );
    c.lineWidth = 2;
    c.strokeStyle = ink;
    c.stroke();
  }
  c.restore();
}

export function puppet(
  c: Surface,
  x: number,
  y: number,
  p: Pose,
  t: number,
  options: {
    size?: number;
    facing?: number;
    wrap?: boolean;
    shadow?: boolean;
    alpha?: number;
  } = {},
) {
  const {
    size = 1,
    facing = 1,
    wrap = false,
    shadow = false,
    alpha = 1,
  } = options;
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha *= alpha;
  c.translate(x, y);
  oval(c, 0, 1, 44 * size, 5.7 * size, "#0B090F9A");
  c.scale(size * facing, size);
  const breath =
    Math.sin(t * 3.7) * (1.05 - 0.44 * Math.min(1, Math.abs(p.mood)));
  const shoulder: Point = [p.shoulder[0], p.shoulder[1] + breath];
  const elbowFar = joint([shoulder[0] - 3, shoulder[1] + 6], p.farHand, 33, -1);
  const elbowNear = joint(
    [shoulder[0] + 4, shoulder[1] + 4],
    p.nearHand,
    34,
    -1,
  );
  const kneeFar = joint(p.hip, p.farFoot, 42, 1);
  const kneeNear = joint(p.hip, p.nearFoot, 42, 1);
  const edge = shadow ? violet : "#6F4836";
  const near = shadow ? "#000000" : amber;
  const far = shadow ? "#000000" : "#BB814B";
  const draw = (a: Point, b: Point, w: number, color: string, seed: number) =>
    strip(c, a, b, w, color, edge, seed, shadow);
  const leg = (knee: Point, foot: Point, color: string, seed: number) => {
    draw(p.hip, knee, 10, color, seed);
    draw(knee, foot, 8, color, seed + 1);
    draw(foot, [foot[0] + 13, foot[1] + 0.2], 7.8, color, seed + 2);
    if (!shadow) oval(c, knee[0], knee[1], 2.4, 2.4, "#86573E");
  };
  leg(kneeFar, p.farFoot, far, 4);
  draw(shoulder, elbowFar, 8.4, far, 8);
  draw(elbowFar, p.farHand, 7.8, far, 9);
  draw(p.hip, shoulder, 13.5, near, 11);
  leg(kneeNear, p.nearFoot, near, 14);
  draw([shoulder[0] + 5, shoulder[1] + 7], elbowNear, 10.4, near, 16);
  draw(elbowNear, p.nearHand, 9, near, 17);
  if (!shadow) {
    oval(c, elbowNear[0], elbowNear[1], 2.55, 2.55, "#935D3D");
    oval(c, elbowNear[0] - 0.3, elbowNear[1] - 0.6, 0.85, 0.85, "#E4A969");
  }
  if (wrap) {
    c.save();
    c.translate(...p.nearHand);
    c.rotate(
      Math.atan2(p.nearHand[1] - elbowNear[1], p.nearHand[0] - elbowNear[0]),
    );
    ribbon(c, -13, 0, 10, 12);
    c.restore();
  }
  face(c, { ...p, shoulder }, t, shadow);
  c.restore();
}

export function barbell(c: Surface, x: number, y: number, angle = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  line(
    c,
    [
      [-115, 3],
      [-42, 2],
      [113, 2.5],
    ],
    "#110F14",
    7,
  );
  line(
    c,
    [
      [-115, 0.3],
      [-42, 0],
      [113, -0.6],
    ],
    "#716B76",
    4.7,
  );
  mark(c, [-114, -1.6], [112, -2], "#BCB4B6", 1.15, 4);
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side * 88, 0);
    for (const k of [-1, 1]) {
      c.save();
      c.translate(k * 8, k * -0.75);
      const plate: Point[] = [
        [-8, -13],
        [-5, -20],
        [4, -21],
        [8, -15],
        [8, 13],
        [4, 20],
        [-6, 20],
        [-8, 14],
      ];
      cut(c, plate, k > 0 ? "#3D3840" : "#292630", "#8A8089", 1.15);
      mark(c, [-3, -16], [-4, 16], "#6D6472", 0.9, k);
      for (let i = 0; i < 6; i++)
        line(
          c,
          [
            [0, -12 + i * 4],
            [4, -9 + i * 4],
          ],
          "#746978",
          0.65,
        );
      c.restore();
    }
    c.restore();
  }
  for (let i = 0; i < 30; i++) {
    const xx = -55 + i * 3.8;
    if (Math.abs(xx) > 14)
      line(
        c,
        [
          [xx, -1.8],
          [xx + 1.9, 1.1],
        ],
        "#48434A",
        0.72,
      );
  }
  c.restore();
}

export function wrapping(c: Surface, t: number, pulls: number[]) {
  glow(c, 509, 264, 369, 185, "#D9A36B", 0.37);
  c.save();
  c.translate(469, 322);
  c.rotate(-0.29);
  strip(c, [-520, 0], [-77, 0], 58, amber, "#79533E", 12, false);
  strip(c, [-77, 0], [160, 0], 52, amber, "#79533E", 18, false);
  const progress = pulls.reduce(
    (sum, cue) => sum + ramp(t, cue - 0.37, cue + 0.38),
    0,
  );
  const tailX = 213 - progress * 33;
  const wag = Math.sin((t - pulls[0]) * 4) * (1 - ramp(progress, 3.1, 4));
  if (progress < 3.96) {
    cut(
      c,
      [
        [61, -17],
        [tailX - 15, -91 + progress * 16 + wag * 8],
        [tailX + 18, -104 + progress * 16 + wag * 9],
        [tailX + 18, -74 + progress * 14],
        [68, 12],
      ],
      "#D7CAB6",
      "#897A71",
      1.75,
    );
    mark(c, [68, -15], [tailX + 9, -86 + progress * 15], "#FEF0D9", 1.65, 7);
    strip(
      c,
      [525, -305],
      [tailX + 16, -85 + progress * 14 + wag * 6],
      34,
      "#CD944E",
      "#74503E",
      6,
      false,
    );
  }
  ribbon(c, 41, 0, 67, 58, Math.min(5, 1 + Math.floor(progress + 0.16)));
  if (progress > 3.65) mark(c, [103, -27], [98, 26], chalk, 2, 18);
  c.restore();
}
