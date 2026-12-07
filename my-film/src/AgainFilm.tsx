import { useLayoutEffect, useRef } from "react";
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  Html5Audio,
  staticFile,
  useCurrentFrame,
} from "remotion";
import cues from "./again-film-cues.json";
import {
  amber,
  camera,
  chalk,
  cut,
  fade,
  floor,
  glide,
  glow,
  lettering,
  line,
  mark,
  mix,
  motes,
  oval,
  paperGrain,
  ramp,
  rect,
  rnd,
  trail,
  violet,
} from "./again-film-art";
import {
  barbell,
  blend,
  gait,
  lifting,
  pose,
  puppet,
  ribbon,
  wrapping,
} from "./again-film-puppet";
import { city, gym, room, threshold } from "./again-film-sets";
import type { Point } from "./again-film-art";

type Surface = CanvasRenderingContext2D;
const { fps, end, shots, events } = cues;
export const againFilmFps = fps;
export const againFilmFrames = end * fps;
const barX = 524;
const rest = floor - 20.5;
const hero = 482;
const grip = barX - hero - 3;
const beat = (t: number, cue: number, decay: number) =>
  t < cue ? 0 : (1 - ramp(t, cue, cue + decay)) ** 2;
const ready = pose({ nearHand: [27, -72], farHand: [-10, -71], gaze: 4 });
const sore = pose({
  hip: [-21, -58],
  shoulder: [-10, -101],
  nearHand: [22, -83],
  farHand: [28, -91],
  lean: 0.28,
  mood: 0.68,
  gaze: 6,
});
const small = pose({
  hip: [-21, -58],
  shoulder: [-12, -106],
  nearHand: [-9, -63],
  farHand: [-16, -62],
  lean: 0.18,
  mood: -0.83,
  gaze: 6,
});
const patient = pose({
  hip: [-8, -81],
  shoulder: [-1, -143],
  mood: -0.4,
  gaze: -3,
});
const looming = pose({
  shoulder: [11, -143],
  nearHand: [26, -67],
  farHand: [18, -67],
  lean: 0.05,
});
const settled = pose({
  hip: [-3, -83],
  shoulder: [2, -145],
  nearHand: [19, -74],
  farHand: [-7, -76],
  mood: -0.11,
  relief: 0.78,
  gaze: -1,
});

const captions = [
  [1.7, 6.7, "He knew the way by heart."],
  [15.4, 19.8, "The bar was where he left it."],
  [36.2, 39.8, "The room went quiet."],
  [58.5, 60.9, "He took the long way home."],
  [76.25, 81.7, "The next morning, he started smaller."],
  [97.15, 102.45, "He waited for his hands to settle."],
  [119.0, 122.7, "It could walk beside him."],
] as const;

function shadowText(
  c: Surface,
  t: number,
  start: number,
  stop: number,
  value: string,
  x: number,
  y: number,
) {
  c.save();
  c.globalAlpha *= fade(t, start, stop);
  lettering(c, value, x, y, 24, violet, "left");
  c.restore();
}

function roomScene(c: Surface, t: number, x: number, zoom: number, cy = 283) {
  const halfWidth = 480 / zoom;
  const halfHeight = 270 / zoom;
  camera(
    c,
    Math.max(halfWidth, Math.min(960 - halfWidth, x)),
    Math.max(halfHeight, Math.min(540 - halfHeight, cy)),
    zoom,
  );
  gym(c, t);
}

function impact(
  c: Surface,
  t: number,
  cue: number,
  atX: number,
  y: number,
  strength = 1,
) {
  const d = t - cue;
  const burst = beat(t, cue, 0.76) * strength;
  const flash = beat(t, cue, 0.19) * strength;
  if (burst <= 0 && flash <= 0) return;
  c.save();
  c.globalAlpha *= flash * 0.22;
  rect(c, -28, -28, 1016, 596, "#FFDCBE");
  c.restore();
  trail(c, atX, y - d * 8, burst * 0.92, Math.floor(t * 12), chalk, 14);
  c.save();
  c.globalAlpha *= burst;
  for (let i = 0; i < 20; i++) {
    const direction = i % 2 === 0 ? 1 : -1;
    const dx = (13 + 97 * rnd(i * 5)) * Math.sqrt(d * 1.7);
    const dy = Math.max(0, (10 + rnd(i + 22) * 69) * d * 2.2 - d * d * 112);
    oval(
      c,
      atX + direction * dx,
      y - dy,
      1.2 + rnd(i) * 2.2,
      0.8 + rnd(i + 11) * 0.8,
      "#DEBFA9",
    );
  }
  c.restore();
}

function aura(c: Surface, x: number, t: number, strength: number) {
  if (strength <= 0) return;
  c.save();
  c.globalAlpha *= strength * 0.68;
  glow(c, x, 285, 139, 143, violet, 0.16);
  motes(c, t * 2, x - 74, 170, 135, 254, violet, 16);
  for (let i = 0; i < 13; i++) {
    const y = 195 + ((rnd(i + 21) * 230 + t * (13 + (i % 4))) % 230);
    const xx = x + (rnd(i + 19) - 0.5) * (135 + Math.sin(t + i) * 17);
    mark(
      c,
      [xx, y],
      [xx + 2 + rnd(i + 8) * 6, y - 3],
      "#BE87FF83",
      0.72,
      Math.floor(t * 8) + i,
    );
  }
  c.restore();
}

function running(
  c: Surface,
  t: number,
  elapsed: number,
  speed: number,
  phase: number,
  dawn: number,
) {
  city(c, t, phase * 101 + elapsed * (135 + speed * 178), false, dawn);
  const x = 358 + 33 * Math.sin(elapsed * 0.8 + phase);
  puppet(
    c,
    x,
    floor,
    gait(elapsed * (0.98 + speed * 0.73) + phase * 0.23, speed),
    t,
    { wrap: true, size: 0.89 + speed * 0.08 },
  );
  c.save();
  c.globalAlpha *= 0.1 + speed * 0.21;
  for (let i = 0; i < 10; i++) {
    const dx = (rnd(i + 3) * 250 + elapsed * (117 + (i % 4) * 45)) % 260;
    const y = 307 + rnd(i + 8) * 115;
    mark(
      c,
      [x - 35 - dx, y],
      [x - 52 - dx - rnd(i + 12) * 14, y + 0.7],
      "#DDD0C0",
      0.8,
      Math.floor(t * 12) + i,
    );
  }
  c.restore();
  const stride = ((elapsed * (0.98 + speed * 0.73) + phase * 0.23) * 2) % 1;
  trail(
    c,
    x - 42 - stride * 18,
    floor - 5,
    0.33 * (1 - stride),
    Math.floor(t * 8),
    "#D2AA91",
    6,
  );
}

function gripInset(c: Surface, t: number) {
  roomScene(c, t, 512, 2.52, 361);
  barbell(c, barX, rest);
  const touch = glide(t, 21.25, events.grip);
  const shake = Math.sin(t * 27) * (0.4 + 1.1 * beat(t, events.grip, 1.4));
  const x = 473 + touch * 47 + shake;
  const y = mix(353, 402, touch);
  cut(
    c,
    [
      [392, 251],
      [401, 245],
      [477, 349],
      [x, y - 3],
      [x + 7, y - 1],
      [x + 6, y + 5],
      [x - 1, y + 7],
      [467, 355],
    ],
    amber,
    "#76503C",
    1.6,
  );
  mark(c, [406, 265], [x - 2, y - 4], "#FFD89C", 0.8, Math.floor(t * 9));
  trail(c, x + 3, y, beat(t, events.grip, 0.5) * 0.65, 32, chalk, 7);
}

function nightRoom(c: Surface, t: number) {
  const reach = glide(t, 64.1, 65.32);
  const take = glide(t, 65.32, 67.5);
  const hip = pose({
    hip: [-16, -80],
    shoulder: [3 + 24 * reach - 18 * take, -126 + 13 * reach - 7 * take],
    nearFoot: [28, -4],
    farFoot: [7, -4],
    nearHand: [
      36 + 87 * reach - 68 * take,
      -74 + 3 * take - Math.sin(Math.PI * take) * 29,
    ],
    farHand: [12, -77],
    lean: 0.18,
    mood: -0.71,
    gaze: 6,
  });
  room(c, t);
  puppet(c, 433, floor, blend(sore, hip, glide(t, 62, 63.25)), t);
  c.save();
  const rx = mix(556, 488, take);
  const ry = mix(353, 355, take) - Math.sin(Math.PI * take) * 29;
  c.translate(rx, ry);
  c.rotate(-0.05 - take * 0.41);
  ribbon(c, -10, 0, 25, 12);
  c.restore();
}

function montage(c: Surface, t: number) {
  const index = Math.floor(t - shots.montage);
  const local = t - shots.montage - index;
  if (index % 2 === 0) {
    running(c, t, local, 0.27 + index * 0.1, index + 3, index > 1 ? 1 : 0);
    return;
  }
  if (index === 1) {
    room(c, t);
    c.save();
    glow(c, 518, 308, 158, 90, "#FFDCA2", 0.35);
    c.translate(469, 309);
    c.rotate(-0.46 + 0.2 * Math.sin(local * Math.PI));
    cut(
      c,
      [
        [-245, -20],
        [-50, -25],
        [145, -20],
        [152, 13],
        [146, 22],
        [-50, 26],
        [-246, 19],
      ],
      amber,
      "#AD7747",
      2,
    );
    ribbon(c, 56, 0, 62, 48);
    c.restore();
    return;
  }
  if (index === 3) {
    city(c, t, -37, false, 1);
    for (let j = 0; j < 4; j++) {
      const x = 491 + j * 23;
      cut(
        c,
        [
          [x, 425 - (j + 1) * 11],
          [x + 23, 425 - (j + 1) * 11],
          [x + 24, 428],
          [x, 428],
        ],
        "#302D3A",
        "#7C6A79",
      );
    }
    puppet(
      c,
      437 + local * 137,
      floor - 42 * glide(local, 0.31, 0.95),
      gait(local * 1.5, 0.72),
      t,
      { wrap: true, size: 0.85 },
    );
    return;
  }
  roomScene(c, t, 454, 1.66 + local * 0.08, 319);
  const p = pose({
    nearHand: [21, -70],
    shoulder: [0, -144 - 4 * Math.sin(local * Math.PI)],
    mood: -0.55,
    gaze: -2,
  });
  puppet(c, 450, floor, p, t, { wrap: true });
  trail(c, 487, 280, 0.32 * Math.sin(local * Math.PI), 41, chalk, 6);
}

function heroLift(c: Surface, t: number) {
  const { secondGrip, secondLift, lockout, setDown } = events;
  const isFinish = t >= shots.rep;
  if (!isFinish)
    roomScene(c, t, 514, 1.19 + 0.075 * glide(t, shots.retry, shots.rep), 307);
  else
    roomScene(c, t, 503, 1.05 + 0.07 * glide(t, shots.rep, shots.release), 291);

  const raise =
    0.27 * glide(t, secondLift, 108.1) +
    0.22 * glide(t, 108.12, 110.1) +
    0.51 * glide(t, 110.04, lockout);
  const lower = glide(t, 113.32, setDown);
  const amount = Math.max(0, raise - lower);
  const y = rest - amount * 69.5;
  const approach = glide(t, shots.retry + 0.05, secondGrip);
  const relax = glide(t, setDown + 0.18, shots.release);
  const effort = fade(t, 104.7, 113.55, 1.8);
  const quiver = effort * (1 - amount) * Math.sin(t * 43) * 0.85;
  const shade = 0.57 - 0.23 * glide(t, 104.8, 114);
  aura(c, 671, t, shade);
  puppet(c, 677 + 12 * glide(t, 106, 116), floor, looming, t, {
    shadow: true,
    facing: -1,
    size: 1.37 - 0.28 * glide(t, 106, lockout),
    alpha: shade + 0.22,
  });
  barbell(c, barX, y + quiver, quiver * 0.003);
  const gripPose = blend(
    patient,
    lifting(grip, y + quiver, amount, 0.24 + effort * 0.72 - amount * 0.44),
    approach,
  );
  puppet(
    c,
    hero,
    floor,
    blend(gripPose, lifting(grip - 6, y - 17, 0.12, -0.3), relax),
    t,
    { wrap: true },
  );
  if (!isFinish)
    trail(
      c,
      barX + 20,
      y,
      effort * 0.36 * (1 - amount),
      Math.floor(t * 9),
      "#F3C486",
      8,
    );
  if (t >= lockout) {
    const d = t - lockout;
    const settle = 1 + 0.25 * Math.sin(d * 12) * Math.exp(-d * 6);
    c.save();
    c.globalAlpha *= 1 - glide(t, 113.9, 114.42);
    c.translate(595, 281 - 21 * glide(t, lockout, lockout + 1.1));
    c.scale(settle, settle);
    glow(c, 0, 0, 77, 37, amber, 0.22);
    lettering(c, "+1 REP", 0, 0, 35, "#FFF1D5");
    mark(c, [-48, 8], [51, 9], amber, 1.6, 25);
    c.restore();
    trail(c, 595, 268, beat(t, lockout, 0.7) * 0.8, 42, amber, 12);
  }
  impact(c, t, setDown, barX, rest + 12, 0.25);
}

function tally(c: Surface, t: number) {
  camera(c, 717, 256, 2.7 + 0.14 * glide(t, 123, 128));
  gym(c, t);
  const write = glide(t, events.chalk, events.chalk + 0.56);
  const lift = glide(t, 123.37, 125.16);
  const retreat = glide(t, 126.18, 127.73);
  const x = 710 + 3 * write - retreat * 15;
  const y = mix(313, 240 + write * 32, lift) + retreat * 43;
  if (write > 0)
    mark(
      c,
      [710, 240],
      [710 + 3 * write, 240 + write * 32],
      "#F1E9D5",
      2.5,
      23,
    );
  cut(
    c,
    [
      [587, 371],
      [576, 364],
      [674, 299],
      [x - 3, y + 4],
      [x + 4, y + 3],
      [x + 8, y + 8],
      [x + 6, y + 13],
      [x - 1, y + 16],
      [683, 309],
    ],
    amber,
    "#6E4938",
    1.4,
  );
  c.save();
  c.translate(x - 4, y + 14);
  c.rotate(-0.83 + retreat * 0.3);
  ribbon(c, -10, 0, 12, 12);
  c.restore();
  cut(
    c,
    [
      [x - 2, y + 5],
      [x - 2, y - 1],
      [x + 1, y - 2],
      [x + 2, y + 5],
    ],
    "#F3EBD7",
    "#A69B90",
    0.6,
  );
  trail(
    c,
    712,
    257,
    fade(t, events.chalk, events.chalk + 0.9, 0.25) * 0.35,
    37,
    chalk,
    7,
  );
}

function title(c: Surface, t: number) {
  rect(c, 0, 0, 960, 540, "#111019");
  c.save();
  c.globalAlpha *= 0.17;
  motes(c, t, 225, 96, 520, 356, "#D5B7A2", 30);
  c.restore();
  const letters = "AGAIN";
  c.font = "700 96px AgainComic";
  const widths = Array.from(letters, (letter) => c.measureText(letter).width);
  const gap = 13;
  let left =
    480 -
    (widths.reduce((total, width) => total + width, 0) +
      (letters.length - 1) * gap) /
      2;
  for (let i = 0; i < letters.length; i++) {
    const reveal = glide(t, cues.type[i], cues.type[i] + 0.17);
    if (reveal > 0) {
      c.save();
      c.globalAlpha *= reveal;
      lettering(
        c,
        letters[i],
        left + widths[i] / 2,
        249 + (1 - reveal) * 7,
        96,
        "#FFFAED",
      );
      c.restore();
    }
    left += widths[i] + gap;
  }
  const width = 350 * glide(t, cues.underline, cues.underline + 0.79);
  if (width > 0) {
    const points: Point[] = [];
    for (let i = 0; i <= width; i += 2) {
      points.push([
        305 + i,
        273 + Math.sin(i * 0.054) * 3.8 + Math.sin(i * 0.13) * 0.65,
      ]);
    }
    line(c, points, "#774AB278", 6.3);
    line(c, points, violet, 2.45);
  }
  c.save();
  c.globalAlpha *= glide(t, cues.whiteLine, cues.whiteLine + 0.7);
  lettering(c, "One rep was enough.", 480, 335, 34, "#FCF5EA");
  c.restore();
  c.save();
  c.globalAlpha *= glide(t, cues.violetLine, cues.violetLine + 0.65);
  lettering(c, "For today.", 480, 379, 28, violet);
  c.restore();
}

function paint(canvas: HTMLCanvasElement, frame: number) {
  const c = canvas.getContext("2d", { alpha: false })!;
  const t = frame / fps;
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.globalAlpha = 1;
  c.lineCap = "round";
  c.lineJoin = "round";
  rect(c, 0, 0, 960, 540, "#13121A");
  c.save();
  if (t < shots.door) {
    city(c, t, 3 + t * 21);
    puppet(c, 123 + t * 48, floor, gait(t * 0.85, 0.06), t, { size: 0.94 });
  } else if (t < shots.approach) {
    const open = glide(t, events.doorSlide, 12.32);
    threshold(c, t, open);
    const walk = glide(t, 7, 9.41);
    const go = glide(t, 11.86, 14);
    const pull = pose({
      nearHand: [48 - open * 8, -94 + open * 14],
      farHand: [26, -77],
      lean: 0.12,
      mood: 0.3,
    });
    const doorPose = blend(
      gait((t - 7) * 0.87, 0.02),
      pull,
      fade(t, 8.7, 13.0, 0.84),
    );
    puppet(c, 265 + 145 * walk + 190 * go, floor, doorPose, t, {
      alpha: 1 - glide(t, 13.25, 14),
    });
    if (t >= events.lamp)
      glow(c, 570, 407, 111, 58, "#FFE2AB", beat(t, events.lamp, 1) * 0.28);
  } else if (t < shots.firstGrip) {
    roomScene(c, t, 480, 1.02, 270);
    const walk = ramp(t, 14, 18.0);
    barbell(c, barX, rest);
    puppet(
      c,
      mix(202, hero, walk),
      floor,
      blend(gait((t - 14) * 0.91, 0.06), ready, glide(t, 17.4, 18.55)),
      t,
    );
  } else if (t < shots.failure) {
    gripInset(c, t);
  } else if (t < shots.impact) {
    roomScene(c, t, 500, 1.06 + 0.15 * glide(t, 26, 32.45), 295);
    const raise = glide(t, events.firstLift, 29.7);
    const tighten = fade(t, 26.5, 33, 0.65);
    const slip = glide(t, events.slip, events.drop);
    const y = rest - 29 * raise * (1 - slip ** 3);
    const shake = tighten * (Math.sin(t * 40) + Math.sin(t * 21) * 0.46);
    barbell(c, barX, y + shake, shake * 0.004 + slip * 0.026);
    const attempt = lifting(
      grip,
      y + shake,
      raise * 0.36,
      0.39 + tighten * 0.73,
    );
    puppet(c, hero + shake * 0.62, floor, blend(attempt, sore, slip * 0.56), t);
    trail(
      c,
      barX,
      y,
      tighten * (0.16 + 0.3 * raise),
      Math.floor(t * 10),
      "#F2C390",
      11,
    );
    if (t > 31.2)
      trail(
        c,
        505,
        294,
        fade(t, 31.2, 33.15, 0.65) * 0.55,
        Math.floor(t * 9),
        "#FFD9A6",
        5,
      );
  } else if (t < shots.emergence) {
    const d = t - events.drop;
    const shake = beat(t, events.drop, 0.47) * Math.sin(d * 61) * 6;
    roomScene(c, t, 488 + shake, 1.1 + 0.07 * glide(t, 34, 40), 285);
    const y =
      rest -
      (d < 0
        ? 29 * (1 - glide(t, events.slip, events.drop) ** 3)
        : 6.2 * beat(t, events.drop, 0.43) * Math.abs(Math.sin(d * 23)));
    barbell(
      c,
      barX,
      y,
      d < 0 ? 0.03 : beat(t, events.drop, 0.45) * Math.sin(d * 33) * 0.04,
    );
    const recoil = glide(t, 33, 33.42);
    const before = lifting(grip, y, 0.27, 1);
    puppet(
      c,
      hero - 28 * recoil,
      floor,
      blend(blend(before, sore, recoil), small, glide(t, 35.25, 39.78) * 0.72),
      t,
    );
    impact(c, t, events.drop, barX, rest + 11);
  } else if (t < shots.standoff) {
    roomScene(c, t, 508, 1.05 + 0.06 * glide(t, 40, 47), 287);
    const born = glide(t, events.shadowRises, 43.24);
    const grow = glide(t, 42, 46.85);
    aura(c, 642, t, born);
    barbell(c, barX, rest);
    puppet(c, 640, floor, looming, t, {
      shadow: true,
      facing: -1,
      size: 0.24 + born * 0.79 + grow * 0.55,
      alpha: born,
    });
    puppet(c, 454, floor, blend(blend(sore, small, 0.72), small, born), t);
    shadowText(c, t, 43.6, 46.85, "Stay down.", 688, 184);
  } else if (t < shots.rain) {
    roomScene(c, t, 522, 1.11 + 0.045 * glide(t, 47, 54), 276);
    const advance = glide(t, events.shadowSteps, 49.7);
    const turn = glide(t, 51.45, 53.74);
    const sx = 642 - 43 * advance;
    aura(c, sx, t, 0.95);
    barbell(c, barX, rest);
    puppet(
      c,
      sx,
      floor,
      blend(
        gait(0.08 + advance, 0.02),
        looming,
        1 - Math.sin(advance * Math.PI),
      ),
      t,
      { shadow: true, facing: -1, size: 1.56 + advance * 0.1 },
    );
    const look = blend(
      small,
      pose({
        shoulder: [-8, -138],
        nearHand: [12, -72],
        lean: -0.15,
        gaze: -5,
        mood: -0.72,
      }),
      glide(t, 49.35, 51.35),
    );
    puppet(
      c,
      454 - 122 * turn,
      floor,
      blend(look, gait(turn * 1.2, 0.05), turn),
      t,
      { facing: t < 51.86 ? 1 : -1 },
    );
    shadowText(c, t, 48.6, 52.2, "Leave it here.", 658, 145);
  } else if (t < shots.room) {
    const d = t - shots.rain;
    city(c, t, 291 - d * 32, true);
    puppet(c, 644 - 51 * d, floor, blend(gait(d * 0.78, 0.04), sore, 0.52), t, {
      facing: -1,
      size: 0.92,
    });
    const trace = 0.54 * (1 - glide(t, 55.1, 58.7));
    puppet(c, 815 - d * 24, floor, looming, t, {
      shadow: true,
      facing: -1,
      size: 1.42,
      alpha: trace,
    });
  } else if (t < shots.wrap) {
    nightRoom(c, t);
  } else if (t < shots.firstRun) {
    room(c, t);
    rect(c, 0, 0, 960, 540, "#14121BCC");
    wrapping(c, t, events.wrapPulls);
    motes(c, t, 240, 140, 487, 245, "#EED3AE", 24);
  } else if (t < shots.montage) {
    const d = t - shots.firstRun;
    running(c, t, d, 0.14 + 0.22 * glide(t, 75, 82), 1, 0);
  } else if (t < shots.return) {
    montage(c, t);
  } else if (t < shots.breath) {
    roomScene(c, t, 480, 1.02, 270);
    const move = glide(t, 89.05, 94.88);
    const presence = glide(t, 91.0, 94.1);
    aura(c, 679, t, presence * 0.66);
    barbell(c, barX, rest);
    puppet(c, 678, floor, looming, t, {
      shadow: true,
      size: 1.46,
      facing: -1,
      alpha: presence * 0.88,
    });
    puppet(
      c,
      188 + (hero - 188) * move,
      floor,
      blend(gait(move * 3.27, 0.03), patient, glide(t, 93.75, 95.22)),
      t,
      { wrap: true },
    );
    shadowText(c, t, 92.9, 95.95, "Same bar.", 720, 192);
  } else if (t < shots.retry) {
    roomScene(c, t, 527, 1.16 + 0.16 * glide(t, 96, 103), 288);
    const inhale = events.breathing.reduce(
      (sum, cue) => sum + fade(t, cue - 0.38, cue + 0.73, 0.36),
      0,
    );
    aura(c, 678, t, 0.48);
    barbell(c, barX, rest);
    puppet(c, 677, floor, looming, t, {
      shadow: true,
      size: 1.43,
      facing: -1,
      alpha: 0.78,
    });
    puppet(
      c,
      hero,
      floor,
      pose({
        ...patient,
        shoulder: [-1, -143 - inhale * 5.1],
        nearHand: [18 + inhale * 9, -72 - inhale * 6],
        mood: -0.43 + inhale * 0.25,
        gaze: 5 - inhale * 8,
      }),
      t,
      { wrap: true },
    );
    if (inhale > 0) {
      c.save();
      c.globalAlpha *= inhale * 0.5;
      mark(
        c,
        [515, 270],
        [533, 265 - inhale * 8],
        "#EBD6B7",
        1.05,
        Math.floor(t * 11),
      );
      mark(c, [516, 275], [529, 276 - inhale * 5], "#EBD6B7", 0.72, 19);
      c.restore();
    }
  } else if (t < shots.release) {
    heroLift(c, t);
  } else if (t < shots.tally) {
    roomScene(c, t, 522, 1.04, 270);
    const stand = glide(t, 117.05, 118.57);
    const go = glide(t, 119.14, 122.96);
    const shrink = glide(t, 117, 120.8);
    barbell(c, barX, rest);
    aura(c, 689 + 47 * go, t, 0.34 * (1 - shrink * 0.65));
    puppet(
      c,
      688 + 45 * go,
      floor,
      blend(looming, gait(go * 1.33, 0.05), go),
      t,
      {
        shadow: true,
        facing: t < 120.32 ? -1 : 1,
        size: 1.09 - 0.34 * shrink,
        alpha: 0.63 - shrink * 0.12,
      },
    );
    const fresh = blend(
      lifting(grip - 6, rest - 17, 0.12, -0.3),
      settled,
      stand,
    );
    puppet(
      c,
      hero + 183 * go,
      floor,
      blend(fresh, gait(go * 2.15, 0.06), Math.sin(go * Math.PI) * 0.9),
      t,
      { wrap: true },
    );
  } else if (t < cues.title) {
    tally(c, t);
  } else {
    title(c, t);
  }
  c.restore();
  paperGrain(c);
  if (t < cues.title) {
    const day =
      t < shots.wrap
        ? 1
        : t < shots.montage
          ? 2
          : t < shots.return
            ? Math.min(8, 2 + Math.floor(t - shots.montage))
            : 8;
    lettering(
      c,
      "DAY " + String(day).padStart(2, "0"),
      37,
      56,
      18,
      "#F8EDDE",
      "left",
    );
    mark(c, [39, 63], [96, 63], day === 1 ? "#C4AA98" : "#D0B3D6", 0.72, day);
    for (const [a, b, caption] of captions) {
      if (t >= a && t <= b) {
        c.globalAlpha = fade(t, a, b);
        lettering(c, caption, 480, 56, 21, "#FFF9ED");
      }
    }
    c.globalAlpha = 1;
  }
  if (t >= cues.fade) {
    c.globalAlpha = glide(t, cues.fade, (againFilmFrames - 1) / fps);
    rect(c, 0, 0, 960, 540, "#000000");
    c.globalAlpha = 1;
  }
  rect(c, 0, 0, 960, 22, "#000000");
  rect(c, 0, 518, 960, 22, "#000000");
}

let fonts: Promise<FontFace[]> | undefined;

export function AgainFilm() {
  const frame = useCurrentFrame();
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const handle = delayRender("Painting Again");
    let active = true;
    fonts ??= Promise.all([
      new FontFace(
        "AgainComic",
        "url(" + JSON.stringify(staticFile("fonts/ComicNeue-Bold.ttf")) + ")",
        { weight: "700" },
      ).load(),
    ]).then((loaded) => {
      for (const font of loaded) document.fonts.add(font);
      return loaded;
    });
    void fonts
      .then(() => {
        if (active && canvas.current) paint(canvas.current, frame);
        continueRender(handle);
      })
      .catch((error: unknown) => {
        if (active)
          cancelRender(
            error instanceof Error ? error : new Error(String(error)),
          );
      });
    return () => {
      active = false;
      continueRender(handle);
    };
  }, [frame]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <canvas
        ref={canvas}
        width={1920}
        height={1080}
        style={{ width: "100%", height: "100%" }}
      />
      <Html5Audio src={staticFile("again-film-sfx.wav")} />
    </AbsoluteFill>
  );
}
