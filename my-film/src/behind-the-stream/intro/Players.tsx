import { useId } from "react";
import { Easing, interpolate } from "remotion";
import {
  StickFigure,
  type ArmPose,
  type StickFigureLook,
  type StickFigurePose,
} from "../rig";

type Player = "caseoh" | "instigator" | "observer";
export type ActingBeat = "question" | "goodnight" | "asking" | "rewind";
const ink = "#201c2a";
const rim = "#ffcf86";

// Each profile has corresponding control points at all three rig angles.
function face(
  width: number,
  jaw: number,
  chin: number,
): StickFigureLook["head"]["face"] {
  const at = (t: number) =>
    `M ${-width} -25 C ${-width + 1} -54 -25 -68 ${-6 * t} -66 C 29 -68 ${width - 2 - 8 * t} -47 ${width - 4 * t} -26 Q ${width - 5 * t} -5 ${width + 3 * t} 9 Q ${width + 4 * t} 29 ${jaw + 7 * t} 43 Q ${18 + 12 * t} ${chin} ${2 + 15 * t} ${chin} Q -24 ${chin - 1} ${-jaw + 8 * t} 41 Q ${-width - 5} 22 ${-width} -25 Z`;
  return [at(0), at(0.5), at(1)];
}
function hair(type: Player): StickFigureLook["head"]["hair"] {
  const at = (t: number) =>
    type === "caseoh"
      ? `M -50 6 Q -60 -16 -54 -44 L -59 -40 Q -58 -58 -37 -62 Q -41 -66 -39 -70 Q -24 -65 -12 -72 Q 11 -80 17 -69 Q 39 -73 48 -54 L 54 -56 Q 55 -43 49 -31 Q ${49 - 6 * t} -39 ${41 - 3 * t} -41 Q 43 -30 28 -28 Q 30 -34 25 -37 Q 20 -24 3 -25 Q 9 -31 5 -39 Q -8 -27 -24 -33 Q -22 -24 -33 -17 L -37 -4 Z`
      : type === "instigator"
        ? `M -45 9 Q -53 -14 -46 -36 Q -39 -64 -9 -65 Q 22 -69 39 -45 L ${44 - 5 * t} -22 L 34 -28 L 29 -21 L 26 -31 L 13 -22 L 7 -33 L -11 -24 L -19 -30 L -32 -8 L -36 7 Z`
        : `M -46 7 Q -55 -16 -43 -43 Q -36 -67 -7 -67 Q 25 -70 40 -46 Q ${47 - 6 * t} -34 43 -25 Q 36 -29 31 -38 Q 19 -29 7 -30 Q -5 -26 -15 -33 Q -18 -23 -30 -19 L -37 4 Z`;
  return [at(0), at(0.5), at(1)];
}
const common = {
  ink,
  metal: "#f6ce82",
  trouserLight: "#536471",
  trouser: "#35424d",
  trouserShade: "#242b3d",
  shoe: "#273141",
};
const looks: Record<Player, StickFigureLook> = {
  caseoh: {
    id: "intro-caseoh",
    palette: {
      ...common,
      skinLight: "#ffdbb1",
      skin: "#f2b28d",
      skinShade: "#cb8072",
      cheek: "#dd7965",
      hair: "#713a30",
      hairFade: "#452c32",
      hairLight: "#d47d47",
      jacketLight: "#52616c",
      jacket: "#323c49",
      jacketShade: "#232833",
      shirt: "#212634",
    },
    head: { face: face(52, 43, 55), hair: hair("caseoh") },
  },
  instigator: {
    id: "intro-instigator",
    palette: {
      ...common,
      skinLight: "#ffe2b2",
      skin: "#f6bb8a",
      skinShade: "#c47c6b",
      cheek: "#ec876b",
      hair: "#2c2634",
      hairFade: "#27222c",
      hairLight: "#5e4a48",
      jacketLight: "#4ca398",
      jacket: "#24736f",
      jacketShade: "#21474e",
      shirt: "#df963d",
    },
    head: { face: face(43, 31, 51), hair: hair("instigator") },
  },
  observer: {
    id: "intro-observer",
    palette: {
      ...common,
      skinLight: "#e8ad7a",
      skin: "#c28661",
      skinShade: "#975c50",
      cheek: "#cf7058",
      hair: "#352834",
      hairFade: "#2b2532",
      hairLight: "#73504a",
      jacketLight: "#e9c28e",
      jacket: "#d0ad82",
      jacketShade: "#937e70",
      shirt: "#216866",
    },
    head: { face: face(43, 28, 52), hair: hair("observer") },
  },
};

const arm = (
  ex: number,
  ey: number,
  wx: number,
  wy: number,
  palm: number,
  spread: number,
): ArmPose => ({ elbow: [ex, ey], wrist: [wx, wy], palm, spread });
const sitting = {
  knees: [
    [-34, 47],
    [43, 46],
  ],
  feet: [
    [-44, 105],
    [53, 104],
  ],
  lift: 0,
} as const;
const poses: Record<ActingBeat, StickFigurePose> = {
  question: {
    ...sitting,
    turn: -15,
    headTurn: -18,
    tilt: -8,
    lean: -4,
    gaze: [1, 0.45],
    smile: 0,
    blink: 0,
    browLift: 8,
    mouthOpen: 0.82,
    mouthRound: 0.5,
    left: arm(-62, -35, -68, -74, -35, 0.89),
    right: arm(64, -59, 76, -22, 108, 0.3),
  },
  goodnight: {
    ...sitting,
    turn: -23,
    headTurn: -9,
    tilt: 4,
    lean: 0,
    gaze: [0, 0.05],
    smile: 0.12,
    blink: 0.38,
    browLift: 0,
    mouthOpen: 0.15,
    left: arm(-61, -43, -41, -7, 93, 0.19),
    right: arm(61, -53, 59, -27, 85, 0.2),
  },
  asking: {
    ...sitting,
    turn: 18,
    headTurn: 25,
    tilt: -9,
    lean: -9,
    gaze: [1, 0.4],
    smile: 0.1,
    blink: 0.02,
    browLift: 7,
    mouthOpen: 0.2,
    left: arm(-47, -45, -29, -37, 45, 0.35),
    right: arm(42, -69, 64, -83, 60, 0.85),
  },
  rewind: {
    ...sitting,
    turn: -22,
    headTurn: -22,
    tilt: -4,
    lean: -5,
    gaze: [1, 0.85],
    smile: 0.65,
    blink: 0.22,
    browLift: 2,
    mouthOpen: 0.08,
    left: arm(-47, -45, -27, -21, 130, 0.22),
    right: arm(48, -54, 45, -30, 92, 0.18),
  },
};

function animatedQuestion(frame: number): StickFigurePose {
  const pose = poses.question;
  const ease = {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  } as const;
  const glance = interpolate(frame, [5, 10], [0, 1], ease);
  const headFollow = interpolate(frame, [11, 23], [0, 1], ease);
  const palmAccent = interpolate(frame, [18, 28, 37], [0, 1, 0.7], ease);
  return {
    ...pose,
    gaze: [pose.gaze[0] + 0.43 * glance, pose.gaze[1] + 0.85 * glance],
    headTurn: pose.headTurn - 6 * headFollow,
    tilt: pose.tilt - 3 * headFollow,
    left: {
      ...pose.left,
      elbow: [pose.left.elbow[0], pose.left.elbow[1] - 2 * palmAccent],
      // Keep the foreground monitor from covering the fingertips.
      wrist: [
        pose.left.wrist[0] + 6 + 2 * palmAccent,
        pose.left.wrist[1] - 7 * palmAccent,
      ],
    },
  };
}

function Beard() {
  return (
    <g strokeLinejoin="round">
      <path
        d="M-51 -4 Q-47 8 -37 13 Q-26 21 -15 18 Q-4 13 7 17 Q18 12 31 18 Q44 19 51 5 Q56 21 52 37 L55 34 Q54 49 44 53 L45 58 L36 57 Q29 67 16 65 L12 69 L1 66 L-7 69 L-14 64 Q-26 66 -36 54 L-40 55 L-43 48 Q-55 42 -55 26 L-58 27 Q-58 13 -51 -4Z"
        fill="url(#copperBeard)"
        stroke={ink}
        strokeWidth="2.9"
      />
      <path
        d="M-49 4Q-43 16 -31 18L-35 23Q-22 20 -16 23Q-30 27 -35 24L-32 30Q-42 26 -44 19L-44 23Q-50 19 -49 4Z"
        fill="#d3854c"
      />
      <path
        d="M-53 12 Q-50 45 -37 44 L-37 49 Q-30 51 -25 48 Q-19 62 -9 58 L-4 63 L7 59 L13 62 Q28 60 38 50 L40 53 Q48 50 52 38 Q46 55 36 57 Q24 68 13 64 L4 67 L-8 65 L-17 63 Q-31 62 -40 51 Q-57 46 -53 12Z"
        fill="#573238"
      />
      <g fill="none" stroke="#c77343" strokeWidth="1.65" strokeLinecap="round">
        <path d="M-43 19q1 6 6 9 M-38 28q0 5 5 8 M-45 35l4 5 M-25 43q2 6 8 7 M-15 48l4 4 M22 48l4-4 M28 47q6-2 9-9 M42 31l3-6" />
        <path
          d="M-47 27q0 5 2 8m7 7 3 3m6-12 3 3m-5 4 3 4m9 10 4 2m-23-11 2 3m28 8 3 1m28-4 3-3m6-12 3-3"
          strokeWidth=".85"
        />
      </g>
      <path
        d="M-18 22 Q-7 11 5 16 Q11 20 15 19 Q21 13 29 17 L38 23 Q30 26 20 23 Q13 28 6 23 Q-3 19 -17 26Z"
        fill="#673732"
      />
    </g>
  );
}
function EyesAndMouth({ who, pose }: { who: Player; pose: StickFigurePose }) {
  const caseoh = who === "caseoh",
    warm = who === "observer";
  const offset = Math.abs(pose.headTurn) * 0.27;
  const open = pose.mouthOpen ?? 0;
  const focus = pose.gaze;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {caseoh && <Beard />}
      <g transform={`translate(${offset} 0)`}>
        {[-1, 1].map((side) => {
          const raised = (pose.browLift ?? 0) * (side === -1 ? 1 : 0.16);
          return (
            <g
              key={side}
              transform={`translate(${side * (caseoh ? 19 : 17)} ${side === -1 ? -1 : 1}) scale(${side === 1 ? 0.86 : 1} 1)`}
            >
              <path
                d={
                  pose.blink > 0.3
                    ? side === -1
                      ? "M-15 -10 Q-6 -17 5 -15 L12 -12 L11 -9 Q-1 -12 -12 -7Z"
                      : "M-13 -11 Q-1 -12 12 -15 L13 -11 Q3 -5 -11 -6Z"
                    : side === -1
                      ? "M-16 -12 Q-9 -23 2 -22 Q10 -21 13 -16 L11 -13 Q1 -18 -10 -10Z"
                      : "M-13 -14 Q-2 -15 10 -21 L14 -18 Q7 -8 -11 -8Z"
                }
                transform={`translate(0 ${-raised})`}
                fill={caseoh ? "#65362e" : looks[who].palette.hair}
                stroke={ink}
                strokeWidth="1.1"
              />
              <g transform={`scale(1 ${1 - pose.blink * 0.65})`}>
                <path
                  d={
                    warm
                      ? "M-12 0 Q-6 -10 2 -9 Q9 -9 12 -1 Q5 7 -4 6 Q-10 5 -12 0Z"
                      : "M-13 2 Q-12 -9 -3 -10 Q8 -12 13 -2 Q15 6 5 8 Q-7 11 -13 2Z"
                  }
                  fill="#fff3d8"
                  stroke={ink}
                  strokeWidth="2.1"
                />
                <ellipse
                  cx={focus[0] * 4.8}
                  cy={focus[1] * 2.5}
                  rx={caseoh ? 5.5 : 4.2}
                  ry="6.35"
                  fill={caseoh ? "#486064" : "#62403b"}
                />
                <ellipse
                  cx={focus[0] * 4.8 + 0.3}
                  cy={focus[1] * 2.5}
                  rx="2.8"
                  ry="4.5"
                  fill={ink}
                />
                <circle
                  cx={focus[0] * 4.8 - 1.3}
                  cy={focus[1] * 2.5 - 2.4}
                  r="1.4"
                  fill="#fff8e5"
                />
              </g>
              {warm && (
                <path
                  d="M-11 -1l-4 -3m5 3l-4 -6"
                  stroke={ink}
                  strokeWidth="1.9"
                />
              )}
              <path
                d="M-8 12 Q-2 15 4 13"
                fill="none"
                stroke={looks[who].palette.skinShade}
                strokeWidth="1.35"
              />
            </g>
          );
        })}
        <path
          d="M1 2 Q1 9 7 11 Q10 13 6 16 Q3 18 -1 16"
          fill={looks[who].palette.skinShade}
          stroke={ink}
          strokeWidth="1.2"
        />
        <path d="M0 4 L2 9" stroke="#ffe3ac" strokeWidth="1.6" />
        {open > 0.45 ? (
          <g transform="translate(4 0) rotate(-4 0 33)">
            <path
              d="M-10 32 Q-8 24 0 24 Q9 22 12 29 Q15 38 10 45 Q6 51 0 48 Q-9 44 -10 32Z"
              fill="#38252c"
              stroke={ink}
              strokeWidth="2"
            />
            <path
              d="M-8 30 Q-3 24 4 25 Q9 24 10 29 Q1 27 -7 33Z"
              fill="#fff1d1"
            />
            <path
              d="M-4 43 Q2 39 11 40 Q8 48 3 47 Q-1 47 -4 43Z"
              fill="#ce7665"
            />
          </g>
        ) : (
          <g transform={`translate(3 ${caseoh ? 4 : 0})`}>
            <path
              d={
                warm
                  ? "M-12 26 Q-2 32 13 23 Q10 33 1 34 Q-5 34 -12 26Z"
                  : caseoh
                    ? "M-13 29 Q-2 28 10 29 Q14 29 16 26 Q13 33 5 33 Q-6 32 -13 29Z"
                    : "M-10 29 Q-2 22 12 25 Q15 27 12 31 Q2 36 -10 29Z"
              }
              fill={caseoh ? "#492c2c" : "#723b40"}
              stroke={ink}
              strokeWidth="1.6"
            />
          </g>
        )}
      </g>
      <g
        fill="none"
        stroke={looks[who].palette.skinShade}
        strokeWidth="1.3"
        opacity=".75"
      >
        <path d="M-38 9l4 -3m-3 8l7 -4m54 2l4 -3" />
      </g>
    </g>
  );
}
function QuestionHand() {
  // Side of the palm faces camera. The thumb points back toward the speaker.
  return (
    <g stroke={ink} strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M-7 3Q-11 1 -16 -5L-26 -11Q-31 -15 -28 -17Q-27 -19 -23 -16L-16 -13L-27 -21Q-30 -24 -27 -26Q-25 -27 -22 -24L-10 -17L-18 -25Q-22 -29 -19 -31Q-17 -33 -13 -29L-2 -20Q3 -16 6 -14Q7 -18 5 -23Q4 -28 7 -29Q11 -30 14 -21Q18 -13 13 -6L6 1Q2 5 -7 3Z"
        fill="#f1b790"
        strokeWidth="1.8"
      />
      <path
        d="M-13 -11Q-7 -9 -4 -5M-10 -17l8 6m8-3q-4 3-4 8"
        fill="none"
        stroke="#bc7b6e"
        strokeWidth="1.1"
      />
      <path
        d="M-24 -23l8 6m-3-12 5 4m20-2q3 1 4 7"
        fill="none"
        stroke="#ffe1b4"
        strokeWidth="1.4"
      />
    </g>
  );
}
function JogHand() {
  return (
    <g
      stroke={ink}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M-3 -4Q2 -5 8 -1L17 4Q22 6 24 10L24 16Q22 18 20 16L18 12L16 11L18 16Q18 19 15 19L11 14Q11 18 8 16L3 10Q-2 9 -5 5Z"
        fill="#cf9269"
      />
      <path
        d="M7 2q8 2 13 7m-16-4 9 6"
        fill="none"
        stroke="#925e51"
        strokeWidth="1"
      />
      <path d="M20 13l2 2" fill="none" stroke="#ead1a4" strokeWidth="1.3" />
    </g>
  );
}

function Headphones() {
  return (
    <g strokeLinejoin="round">
      <path
        d="M-56 2 Q-66 -72 -17 -77 Q28 -88 48 -49 Q58 -28 55 -3"
        fill="none"
        stroke={ink}
        strokeWidth="10"
      />
      <path
        d="M-60 -22 Q-62 -69 -22 -75 Q16 -82 35 -62"
        fill="none"
        stroke="#7c9696"
        strokeWidth="2.8"
      />
      <path
        d="M-56 16 Q-69 50 -57 77 Q-45 103 -55 124"
        fill="none"
        stroke={ink}
        strokeWidth="2"
      />
      <path
        d="M47 -20 Q53 -25 57 -17 L60 3 Q60 12 52 15 L48 11Z"
        fill="#343744"
        stroke={ink}
        strokeWidth="2.4"
      />
      <g transform="translate(-54 -2) rotate(-9)">
        <rect
          x="-10"
          y="-20"
          width="20"
          height="43"
          rx="8"
          fill="#202530"
          stroke={ink}
          strokeWidth="2.8"
        />
        <rect x="-9" y="-16" width="9" height="32" rx="4" fill="#456069" />
        <path
          d="M-5 -12v13"
          stroke="#9dd1c3"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}
function HairGlints() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M-48 -43Q-45 -58 -32 -60L-36 -55Q-21 -69 -7 -66Q-23 -62 -26 -54Q-36 -57 -48 -43Z"
        fill="#b5653b"
      />
      <path
        d="M-21 -49Q-9 -68 10 -65Q0 -65 -6 -55Q4 -61 16 -56Q0 -55 -6 -47Q-8 -53 -6 -55Q-16 -53 -21 -49Z"
        fill="#a95b36"
      />
      <path
        d="M-43 -38q5-10 13-12m9-10q7-5 14-5m20 16q8-7 15-4m-2 5q6-4 11-2m-50 9q7-4 12-2"
        fill="none"
        stroke="#d0824b"
        strokeWidth="1.2"
      />
      <path
        d="M1 -34q11-14 19-11q-8 1-13 9m19-2q7-9 12-7"
        fill="none"
        stroke="#4e3233"
        strokeWidth="1.5"
      />
    </g>
  );
}
function KnitCap() {
  return (
    <g stroke={ink} strokeLinejoin="round">
      <path
        d="M-49 -30 Q-54 -66 -35 -77 Q-19 -91 4 -83 Q36 -82 45 -45 L44 -30Z"
        fill="#e76f50"
        strokeWidth="2.8"
      />
      <path
        d="M-44 -50 Q-37 -74 -18 -78 M-26 -50 Q-21 -76 -7 -80 M5 -51 Q7 -69 4 -78 M26 -48 Q24 -61 19 -70"
        fill="none"
        stroke="#aa5041"
        strokeWidth="1.5"
      />
      <path
        d="M-51 -36 Q-8 -50 45 -39 L46 -24 Q2 -32 -47 -19 Q-51 -18 -51 -23Z"
        fill="#ff9663"
        strokeWidth="2.6"
      />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={`M${-45 + i * 6.6} ${-32 - 6 * Math.sin(i * 0.22)}l1 7`}
          stroke="#bb5742"
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M-46 13q-5 12 3 12q5 0 5-8"
        fill="none"
        stroke="#e4d4bb"
        strokeWidth="3"
      />
    </g>
  );
}
function Band() {
  return (
    <g>
      <path
        d="M-48 -20 Q-43 -49 -20 -57 Q11 -69 36 -46 L42 -34 Q14 -52 -12 -45 Q-35 -40 -42 -18Z"
        fill="#4eb2a6"
        stroke={ink}
        strokeWidth="2.2"
      />
      <path
        d="M-41 -31 Q-18 -61 17 -52"
        fill="none"
        stroke="#a6d6bc"
        strokeWidth="1.7"
      />
      <path
        d="M-45 14q-7 14 2 15q7 -1 6 -12"
        fill="none"
        stroke="#6f493a"
        strokeWidth="5"
      />
      <path
        d="M-45 14q-7 14 2 15q7 -1 6 -12"
        fill="none"
        stroke={rim}
        strokeWidth="2.7"
      />
    </g>
  );
}
function Curls() {
  return (
    <g fill="#3d2b35" stroke={ink} strokeWidth="2.8">
      <path d="M-28 -38 Q-44 -31 -56 -42 Q-68 -38 -72 -50 Q-91 -48 -91 -62 Q-100 -70 -92 -80 Q-95 -95 -79 -97 Q-72 -110 -58 -102 Q-42 -110 -35 -98 Q-19 -101 -18 -86 Q-5 -81 -15 -66 Q-11 -53 -28 -49Z" />
      <path
        d="M-85 -68q-1-10 8-10m-1-11q8-8 16-3m5-6q8-2 12 5m-23 34q9 4 13-3"
        fill="none"
        stroke="#78504a"
        strokeWidth="2.7"
      />
    </g>
  );
}
function Clothing({ who }: { who: Player }) {
  if (who === "caseoh")
    return (
      <g>
        <path
          d="M-33 0Q-17 -8 0 -4Q17 -10 32 -1Q22 18 2 21Q-17 20 -33 0Z"
          fill="#212935"
          stroke={ink}
          strokeWidth="1.8"
        />
        <path
          d="M-23 3Q-9 17 2 17Q15 12 23 3"
          fill="none"
          stroke="#75838a"
          strokeWidth="1.4"
        />
        <path
          d="M-7 15Q-10 35 -8 49M11 13Q16 29 12 43"
          fill="none"
          stroke="#c4c6bc"
          strokeWidth="1.8"
        />
        <path d="M-8 45v6m20-11v6" stroke="#e7d7b0" strokeWidth="2.5" />
        <path
          d="M-21 78l7-9h25l8 10m-36-2q17 5 34-1"
          fill="none"
          stroke="#27303b"
          strokeWidth="1.6"
        />
      </g>
    );
  const instigator = who === "instigator";
  return (
    <g>
      <path
        d="M-29 -1Q-3 4 2 18Q16 6 26 -2L26 93H-24Z"
        fill={instigator ? "#e7a84b" : "#398c82"}
      />
      <path
        d="M-29 -2l17 29 10 -10 13 9 15-27"
        fill={instigator ? "#f2b55b" : "#255759"}
        stroke={ink}
        strokeWidth="1.7"
      />
      <path
        d={instigator ? "M-24 -3L-8 22 -10 96M25 0L12 25 11 95" : "M2 16v81"}
        fill="none"
        stroke={instigator ? "#28625e" : "#d9cb95"}
        strokeWidth="2.8"
      />
      <path
        d="M-22 59l11 -2m12 27l14 -3"
        fill="none"
        stroke={ink}
        opacity=".36"
        strokeWidth="1.4"
      />
    </g>
  );
}

export function PlayerFigure({
  who,
  beat,
  x,
  y,
  size,
  nearArmOnly = false,
  actingFrame,
}: {
  who: Player;
  beat: ActingBeat;
  x: number;
  y: number;
  size: number;
  nearArmOnly?: boolean;
  actingFrame?: number;
}) {
  const pose =
    beat === "question" && actingFrame !== undefined
      ? animatedQuestion(actingFrame)
      : poses[beat];
  const id = useId();
  return (
    <g
      transform={`translate(${x} ${y}) scale(${size * (who === "caseoh" ? 1.15 : 1)} ${size})`}
    >
      <defs>
        <g id={id}>
          <StickFigure
            look={looks[who]}
            pose={pose}
            x={0}
            y={0}
            nearArmOnly={nearArmOnly}
            shoulderWidth={who === "caseoh" ? 1.36 : 1}
            costume={{
              behindHead: who === "observer" ? <Curls /> : undefined,
              hairHighlights: who === "caseoh" ? <HairGlints /> : undefined,
              faceDetails: <EyesAndMouth who={who} pose={pose} />,
              headwear:
                who === "caseoh" ? (
                  <Headphones />
                ) : who === "instigator" ? (
                  <KnitCap />
                ) : (
                  <Band />
                ),
              chest: <Clothing who={who} />,
              nearHand:
                beat === "question" ? (
                  <QuestionHand />
                ) : beat === "rewind" ? (
                  <JogHand />
                ) : undefined,
            }}
          />
        </g>
        <mask
          id={id + "-silhouette"}
          maskUnits="userSpaceOnUse"
          x="-150"
          y="-300"
          width="300"
          height="500"
          style={{ maskType: "alpha" }}
        >
          <use href={"#" + id} />
        </mask>
      </defs>
      <use href={"#" + id} />
      <g mask={`url(#${id}-silhouette)`}>
        <rect
          x="-135"
          y="-280"
          width="270"
          height="440"
          fill="url(#castLight)"
          style={{ mixBlendMode: "hard-light" }}
        />
        <path
          d="M-113 -19Q-89 -22 -78 -43Q-82 -7 -51 -11Q-32 26 14 10L52 -14Q40 21 71 23L78 80H-118Z"
          fill="#232d41"
          opacity=".3"
        />
      </g>
    </g>
  );
}
