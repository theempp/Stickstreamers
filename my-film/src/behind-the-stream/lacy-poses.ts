import { mix, type ArmPose, type Point, type StickFigurePose } from "./rig";

const hand = (
  elbow: Point,
  wrist: Point,
  palm: number,
  spread: number,
): ArmPose => ({
  elbow,
  wrist,
  palm,
  spread,
});

export const front: StickFigurePose = {
  turn: 0,
  headTurn: 0,
  tilt: -2,
  gaze: [0, 0],
  smile: 0.68,
  blink: 0,
  lean: 0,
  lift: 1,
  left: hand([-67, -51], [-73, -13], 181, 0.32),
  right: hand([62, -51], [68, -16], -181, 0.36),
  knees: [
    [-25, 58],
    [24, 58],
  ],
  feet: [
    [-30, 111],
    [30, 111],
  ],
};

export const threeQuarter: StickFigurePose = {
  ...front,
  turn: -37,
  headTurn: -43,
  tilt: 3,
  gaze: [0.46, -0.2],
  smile: 0.5,
  lean: -2,
  left: hand([-45, -49], [-43, -16], 172, 0.27),
  right: hand([59, -56], [53, -22], 196, 0.29),
  knees: [
    [-25, 58],
    [15, 57],
  ],
  feet: [
    [-31, 111],
    [18, 110],
  ],
};

export const profile: StickFigurePose = {
  ...front,
  turn: 90,
  headTurn: 90,
  tilt: -3,
  gaze: [0.45, 0],
  smile: 0.31,
  lean: 3,
  left: hand([-15, -54], [-8, -17], 176, 0.28),
  right: hand([31, -50], [34, -14], 170, 0.22),
  knees: [
    [-5, 59],
    [15, 55],
  ],
  feet: [
    [-5, 111],
    [18, 106],
  ],
};

const release: StickFigurePose = {
  ...profile,
  turn: 78,
  headTurn: 84,
  tilt: -13,
  gaze: [0.65, -0.78],
  smile: 0,
  lift: 9,
  lean: 11,
  left: hand([38, -154], [72, -224], 113, 0.37),
  right: hand([59, -145], [84, -186], 31, 0.76),
  knees: [
    [-15, 54],
    [15, 55],
  ],
  feet: [
    [-27, 105],
    [27, 110],
  ],
};

const watch: StickFigurePose = {
  ...release,
  turn: 69,
  headTurn: 76,
  tilt: -9,
  lift: 2,
  lean: 6,
  left: hand([2, -61], [48, -54], 105, 0.23),
  right: hand([52, -51], [67, -54], 82, 0.31),
  feet: [
    [-27, 111],
    [27, 111],
  ],
};

const recoil: StickFigurePose = {
  ...watch,
  turn: 45,
  headTurn: 35,
  tilt: 6,
  gaze: [0.22, -0.25],
  smile: 0.33,
  lift: -6,
  lean: 6,
  left: hand([-46, -56], [-44, -20], 179, 0.46),
  right: hand([67, -55], [77, -29], 178, 0.48),
  knees: [
    [-34, 50],
    [38, 54],
  ],
  feet: [
    [-33, 111],
    [28, 111],
  ],
};

const open: StickFigurePose = {
  ...front,
  turn: -6,
  headTurn: -8,
  tilt: -6,
  gaze: [-0.18, -0.19],
  smile: 1,
  lift: 13,
  lean: -3,
  left: hand([-102, -124], [-145, -164], 305, 0.94),
  right: hand([108, -125], [148, -150], 59, 1),
  knees: [
    [-25, 61],
    [33, 60],
  ],
  feet: [
    [-32, 111],
    [34, 111],
  ],
};

const settle: StickFigurePose = {
  ...open,
  turn: 1,
  headTurn: 3,
  tilt: 4,
  gaze: [0.28, 0.05],
  smile: 0.87,
  lift: 5,
  lean: 3,
  left: hand([-100, -105], [-147, -126], 300, 0.9),
  right: hand([106, -106], [153, -123], 57, 0.93),
};

const step = (value: number) => {
  const clamped = Math.max(0, Math.min(value, 1));
  return clamped * clamped * (3 - 2 * clamped);
};
const point = (a: Point, b: Point, t: number): Point => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];
const arm = (a: ArmPose, b: ArmPose, t: number): ArmPose =>
  hand(
    point(a.elbow, b.elbow, t),
    point(a.wrist, b.wrist, t),
    mix(a.palm, b.palm, t),
    mix(a.spread, b.spread, t),
  );
const between = (
  a: StickFigurePose,
  b: StickFigurePose,
  t: number,
): StickFigurePose => ({
  turn: mix(a.turn, b.turn, t),
  headTurn: mix(a.headTurn, b.headTurn, t),
  tilt: mix(a.tilt, b.tilt, t),
  gaze: point(a.gaze, b.gaze, t),
  smile: mix(a.smile, b.smile, t),
  blink: mix(a.blink, b.blink, t),
  lean: mix(a.lean, b.lean, t),
  lift: mix(a.lift, b.lift, t),
  left: arm(a.left, b.left, t),
  right: arm(a.right, b.right, t),
  knees: [point(a.knees[0], b.knees[0], t), point(a.knees[1], b.knees[1], t)],
  feet: [point(a.feet[0], b.feet[0], t), point(a.feet[1], b.feet[1], t)],
});
const blinkAt = (time: number, beat: number) =>
  step(1 - Math.abs(time - beat) / 0.105);

export function referencePose(
  base: StickFigurePose,
  seconds: number,
  offset: number,
): StickFigurePose {
  const drift = Math.sin(seconds * 2.3 + offset);
  return {
    ...base,
    lift: base.lift + drift * 1.9,
    tilt: base.tilt + drift * 1.2,
    blink: blinkAt(seconds, 1.1 + offset * 0.43),
  };
}

const performanceKeys = [
  { time: 0, pose: release },
  {
    time: 0.38,
    pose: {
      ...release,
      tilt: -11,
      lift: 4,
      left: hand([36, -148], [73, -213], 122, 0.26),
    },
  },
  { time: 1.42, pose: watch },
  {
    time: 1.69,
    pose: { ...watch, tilt: -12, lift: 4, gaze: [0.84, -0.18] as Point },
  },
  { time: 2.08, pose: recoil },
  { time: 2.76, pose: open },
  { time: 3.36, pose: settle },
  { time: 4.09, pose: { ...open, headTurn: -3, lift: 8, tilt: -4 } },
  { time: 5.07, pose: settle },
  {
    time: 6.55,
    pose: { ...settle, headTurn: 0, tilt: -2, lift: 6, smile: 0.98 },
  },
];

export function performancePose(seconds: number): StickFigurePose {
  const next = performanceKeys.findIndex(({ time }) => time > seconds);
  if (next < 1)
    return performanceKeys[next === 0 ? 0 : performanceKeys.length - 1].pose;
  const from = performanceKeys[next - 1];
  const to = performanceKeys[next];
  const pose = between(
    from.pose,
    to.pose,
    step((seconds - from.time) / (to.time - from.time)),
  );
  return {
    ...pose,
    lift: pose.lift + Math.sin(seconds * 8) * 0.9,
    blink:
      Math.max(
        blinkAt(seconds, 1.88),
        blinkAt(seconds, 3.39),
        blinkAt(seconds, 5.78),
      ) * 0.88,
  };
}
