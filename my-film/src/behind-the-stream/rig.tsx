import { useId, type ReactNode } from "react";

export type Point = readonly [x: number, y: number];
type Angles = readonly [front: string, threeQuarter: string, side: string];

export type StickFigureLook = {
  id: string;
  palette: {
    ink: string;
    skinLight: string;
    skin: string;
    skinShade: string;
    cheek: string;
    hair: string;
    hairFade: string;
    hairLight: string;
    jacketLight: string;
    jacket: string;
    jacketShade: string;
    shirt: string;
    metal: string;
    trouserLight: string;
    trouser: string;
    trouserShade: string;
    shoe: string;
  };
  head: { face: Angles; hair: Angles };
};

export type ArmPose = {
  elbow: Point;
  wrist: Point;
  palm: number;
  spread: number;
};

export type StickFigurePose = {
  turn: number;
  headTurn: number;
  tilt: number;
  gaze: Point;
  smile: number;
  blink: number;
  mouthOpen?: number;
  mouthRound?: number;
  browLift?: number;
  lean: number;
  lift: number;
  left: ArmPose;
  right: ArmPose;
  knees: readonly [Point, Point];
  feet: readonly [Point, Point];
};

export const mix = (a: number, b: number, amount: number) =>
  a + (b - a) * amount;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const degrees = (n: number) => (n * Math.PI) / 180;
const coords = (point: Point) => point.join(" ");
const angle = (a: Point, b: Point) =>
  (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const pointBetween = (a: Point, b: Point, t: number): Point => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];

const pathAt = (paths: Angles, turn: number) => {
  const segment = turn < 0.5 ? 0 : 1;
  const numbers = paths[segment + 1].match(/-?\d+(?:\.\d+)?/g) ?? [];
  let index = 0;
  return paths[segment].replace(/-?\d+(?:\.\d+)?/g, (value) =>
    String(mix(Number(value), Number(numbers[index++]), turn * 2 - segment)),
  );
};

type Palette = StickFigureLook["palette"];

// Costume layers inherit the rig's head turn, tilt, chest position and scale.
export type StickFigureCostume = {
  behindHead?: ReactNode;
  hairHighlights?: ReactNode;
  faceDetails?: ReactNode;
  headwear?: ReactNode;
  chest?: ReactNode;
  nearHand?: ReactNode;
};

function Head({
  look,
  pose,
  x,
  y,
  id,
  costume,
}: {
  look: StickFigureLook;
  pose: StickFigurePose;
  x: number;
  y: number;
  id: string;
  costume?: StickFigureCostume;
}) {
  const color = look.palette;
  const turn = clamp(Math.abs(pose.headTurn) / 90);
  const mirror = pose.headTurn < 0 ? -1 : 1;
  const smile = pose.smile;
  const eyeHeight = Math.max(0.3, (1 - pose.blink) * (1 - smile * 0.49));
  const nearEye = mix(-18, 22, turn);
  const farEye = mix(20, 49, turn);
  const mouthX = mix(1, 29, turn);
  const mouthOpen = clamp(pose.mouthOpen ?? 0);
  const mouthRound = clamp(pose.mouthRound ?? 0);
  const face = pathAt(look.head.face, turn);
  const hair = pathAt(look.head.hair, turn);
  const earX = mix(-45, -23, turn);
  return (
    <g
      data-part="head"
      transform={`translate(${x} ${y}) rotate(${pose.tilt}) scale(${mirror} 1)`}
    >
      <defs>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2=".83" y2="1">
          <stop stopColor={color.skinLight} />
          <stop offset=".60" stopColor={color.skin} />
          <stop offset="1" stopColor={color.skinShade} />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="1" x2=".25" y2=".1">
          <stop stopColor={color.hairFade} />
          <stop offset=".7" stopColor={color.hair} />
        </linearGradient>
        <clipPath id={`${id}-face`}>
          <path d={face} />
        </clipPath>
      </defs>
      {costume?.behindHead}
      <g
        opacity={clamp(1 - turn * 2.8)}
        transform={`translate(${45 - turn * 15} 8)`}
      >
        <path
          d="M -2 -10 C 14 -16 16 10 1 16 Z"
          fill={color.skinShade}
          stroke={color.ink}
          strokeWidth="2.4"
        />
      </g>
      <path
        d={face}
        fill={`url(#${id}-skin)`}
        stroke={color.ink}
        strokeWidth="3.1"
      />
      <g clipPath={`url(#${id}-face)`}>
        <path
          d={`M -54 12 C -34 43 -8 53 ${24 + turn * 9} 44 Q 39 40 52 20 L 58 65 L -56 68 Z`}
          fill={color.skinShade}
          opacity=".32"
        />
        <ellipse
          cx={nearEye - 7}
          cy={21 - smile * 4}
          rx="11"
          ry="5"
          fill={color.cheek}
          opacity={0.28 + smile * 0.26}
        />
        <ellipse
          cx={farEye + 4}
          cy="18"
          rx="9"
          ry="4.5"
          fill={color.cheek}
          opacity={clamp(0.42 - turn)}
        />
      </g>
      <path
        data-part="hair"
        d={hair}
        fill={`url(#${id}-fade)`}
        stroke={color.ink}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {costume?.hairHighlights ?? <>
      <path
        d={`M ${-39 - turn * 3} -45 C -28 -61 -2 -67 16 -61 Q 30 -58 34 -49 C 17 -57 -15 -54 -34 -40 Z`}
        fill={color.hairLight}
        opacity=".52"
      />
      <path
        d="M -30 -52 C -18 -60 -2 -63 9 -62 M -20 -49 Q 3 -58 21 -54"
        fill="none"
        stroke={color.hairLight}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity=".65"
      />
      </>}
      <g transform={`translate(${earX} 9) rotate(${-11 + turn * 5})`}>
        <path
          d="M 4 -11 C -9 -18 -13 -4 -9 6 C -7 12 -2 14 4 9"
          fill={color.skin}
          stroke={color.ink}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M -5 -4 Q 0 -9 1 -1 Q -3 -1 -2 4"
          fill="none"
          stroke={color.skinShade}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
      {costume?.faceDetails ?? <>
      {[
        { x: nearEye, width: mix(1, 0.85, turn), alpha: 1, slant: -1 },
        {
          x: farEye,
          width: mix(1, 0.52, turn),
          alpha: clamp(1.5 - turn * 1.95),
          slant: 1,
        },
      ].map(({ x: eyeX, width, alpha, slant }) => (
        <g
          key={slant}
          opacity={alpha}
          transform={`translate(${eyeX} ${1 - turn * 2}) scale(${width} 1)`}
        >
          <path
            d={`M -12 ${-11 - smile * 2 - slant * 2} Q -3 ${-17 + smile * 3} 8 ${-14 + slant * 2} Q 13 -12 11 -9 Q -2 -10 -11 -6 Q -15 -6 -12 ${-11 - smile * 2 - slant * 2} Z`}
            fill={color.hair}
            transform={pose.browLift ? `translate(0 ${-pose.browLift * (slant === 1 ? 0.8 : 1)})` : undefined}
          />
          <g transform={`translate(0 ${-smile * 2}) scale(1 ${eyeHeight})`}>
            <path
              d="M -9 3 Q -3 -5 7 0 Q 10 1 10 3 Q 2 7 -6 5 Z"
              fill="#f8d8bf"
              stroke={color.ink}
              strokeWidth="2"
            />
            <ellipse
              cx={pose.gaze[0] * 3.1 + turn * 2}
              cy={1 + pose.gaze[1] * 1.9}
              rx="3.5"
              ry="4"
              fill="#3b2a30"
            />
            <circle
              cx={pose.gaze[0] * 3.1 + turn * 2 - 0.55}
              cy={pose.gaze[1] * 1.9 - 0.8}
              r=".9"
              fill="#fff2df"
            />
          </g>
          <path
            d="M -8 8 Q 0 11 8 7"
            fill="none"
            stroke={color.skinShade}
            strokeWidth="1.1"
            opacity={smile * 0.7}
            strokeLinecap="round"
          />
        </g>
      ))}
      <g
        transform={`translate(${mix(0, 35, turn)} ${8 - turn * 2}) scale(${1 - turn * 0.55} 1)`}
      >
        <path
          d="M 0 -8 Q 1 -1 6 3 Q 8 7 0 8"
          fill="none"
          stroke={color.skinShade}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M -3 7 Q 0 5 3 7"
          fill="none"
          stroke={color.ink}
          strokeWidth="1.1"
          opacity=".61"
          strokeLinecap="round"
        />
      </g>
      <g
        transform={`translate(${mouthX} ${29 - turn * 1.5}) scale(${1 - turn * 0.57} 1)`}
      >
        {mouthOpen > 0.02 ? (
          <>
            <ellipse
              cx={0}
              cy={2 + mouthOpen * 4}
              rx={8 + (1 - mouthRound) * 5 + smile * 2}
              ry={1.6 + mouthOpen * 11}
              fill={color.ink}
              stroke={color.skinShade}
              strokeWidth="1.5"
            />
            <path
              d="M -7 0 Q 1 2 8 0"
              fill="none"
              stroke="#fff0da"
              strokeWidth="2.4"
              opacity={mouthOpen * (1 - mouthRound)}
              strokeLinecap="round"
            />
          </>
        ) : <>
        <path
          d={`M ${-7 - 14 * smile} ${1 - 6 * smile} Q -4 ${-2 + 6 * smile} ${9 + 10 * smile} ${-1 - 6 * smile} Q 6 ${3 + 24 * smile} ${-7 - 14 * smile} ${1 - 6 * smile} Z`}
          fill="#6c383f"
          stroke="#67353c"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d={`M -20 -4 Q -4 4 18 -6 Q 14 2 10 4 Q -5 10 -16 1 Z`}
          fill="#fff0da"
          opacity={clamp((smile - 0.22) / 0.78)}
          transform={`scale(${0.62 + 0.38 * smile} ${0.82 + 0.18 * smile})`}
        />
        <path
          d="M -9 14 Q 0 17 7 13"
          fill="none"
          stroke={color.skinShade}
          strokeWidth="1.65"
          opacity={smile * 0.9}
          strokeLinecap="round"
        />
        </>}
      </g>
      </>}
      {costume?.headwear}
    </g>
  );
}

function Hand({
  wrist,
  rotation,
  open,
  color,
}: {
  wrist: Point;
  rotation: number;
  open: number;
  color: Palette;
}) {
  return (
    <g
      data-part="hand"
      transform={`translate(${coords(wrist)}) rotate(${rotation}) scale(${mix(0.85, 1, open)} 1)`}
    >
      <path
        d={`M -5 6 Q -7 0 -6 -5 L ${-9 - open * 2} ${-9 - open * 3} Q -11 -15 -7 -14 L -4 -11 L ${-3 - 4 * open} ${-19 - open * 5} Q -7 -26 -3 -25 L 0 -16 L 1 ${-21 - open * 7} Q 4 ${-25 - open * 7} 6 ${-21 - open * 7} L 6 -15 L ${7 + open * 3} ${-20 - open * 3} Q ${11 + open * 4} -24 ${10 + open * 4} -18 L 9 -11 Q 13 -14 ${12 + open * 4} -10 L 8 -2 Q 7 4 4 7 Z`}
        fill={color.skin}
        stroke={color.ink}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M -4 -11 Q 2 -12 4 -6 M -4 1 Q 0 0 3 1"
        fill="none"
        stroke={color.skinShade}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  );
}

function Sleeve({
  shoulder,
  arm,
  color,
  shaded,
  hand,
}: {
  shoulder: Point;
  arm: ArmPose;
  color: Palette;
  shaded: boolean;
  hand?: ReactNode;
}) {
  const beforeElbow = pointBetween(shoulder, arm.elbow, 0.87);
  const afterElbow = pointBetween(arm.elbow, arm.wrist, 0.14);
  const bend = `M ${coords(shoulder)} L ${coords(beforeElbow)} Q ${coords(arm.elbow)} ${coords(afterElbow)} L ${coords(arm.wrist)}`;
  const cuff = pointBetween(arm.elbow, arm.wrist, 0.92);
  return (
    <g
      data-part={shaded ? "far-sleeve" : "near-sleeve"}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {!hand && <Hand
        wrist={arm.wrist}
        rotation={arm.palm}
        open={arm.spread}
        color={color}
      />}
      <path d={bend} fill="none" stroke={color.ink} strokeWidth="29" />
      <path
        d={bend}
        fill="none"
        stroke={shaded ? color.jacketShade : color.jacket}
        strokeWidth="24"
      />
      <path
        d={bend}
        transform="translate(-3 -4)"
        fill="none"
        stroke={color.jacketLight}
        opacity={shaded ? 0.42 : 0.83}
        strokeWidth="4.8"
      />
      <path
        d={`M ${coords(cuff)} L ${coords(arm.wrist)}`}
        stroke={color.jacketShade}
        strokeWidth="21"
      />
      <path
        d="M 0 -8 L 0 8 M 3 -7 L 3 7"
        transform={`translate(${coords(cuff)}) rotate(${angle(arm.elbow, arm.wrist)})`}
        stroke={color.jacketLight}
        strokeWidth="1.15"
      />
      {hand && <g transform={`translate(${coords(arm.wrist)})`}>{hand}</g>}
    </g>
  );
}

function Leg({
  hip,
  knee,
  foot,
  color,
  far,
  toe,
}: {
  hip: Point;
  knee: Point;
  foot: Point;
  color: Palette;
  far: boolean;
  toe: number;
}) {
  const upper = `M ${coords(hip)} Q ${knee[0] - 4} ${knee[1] - 16} ${coords(knee)}`;
  const lower = `M ${coords(knee)} Q ${knee[0] + 2} ${knee[1] + 16} ${coords(foot)}`;
  return (
    <g
      data-part={far ? "far-leg" : "near-leg"}
      fill="none"
      strokeLinecap="round"
    >
      <g transform={`translate(${coords(foot)}) scale(${toe} 1)`}>
        <path
          d="M -8 -6 Q 5 -11 11 -4 L 23 1 Q 31 5 25 12 L -8 12 Q -15 10 -13 3 Z"
          fill={color.shoe}
          stroke={color.ink}
          strokeWidth="2.4"
        />
        <path
          d="M -10 11 L 25 10"
          stroke={color.trouserLight}
          strokeWidth="2.6"
          opacity=".76"
        />
      </g>
      <path d={upper} stroke={color.ink} strokeWidth="31" />
      <path d={lower} stroke={color.ink} strokeWidth="26" />
      <path
        d={upper}
        stroke={far ? color.trouserShade : color.trouser}
        strokeWidth="26"
      />
      <path
        d={lower}
        stroke={far ? color.trouserShade : color.trouser}
        strokeWidth="21"
      />
      <path
        d={`M ${hip[0] - 7} ${hip[1] + 10} Q ${knee[0] - 11} ${knee[1] - 8} ${knee[0] - 6} ${knee[1] + 8} L ${foot[0] - 5} ${foot[1] - 6}`}
        stroke={color.trouserLight}
        opacity={far ? 0.32 : 0.77}
        strokeWidth="2.15"
      />
      <path
        d={`M ${knee[0] + 4} ${knee[1] - 6} l -8 4 M ${foot[0] - 6} ${foot[1] - 3} l 12 -2`}
        stroke={color.trouserShade}
        strokeWidth="1.5"
        opacity=".83"
      />
    </g>
  );
}

export function StickFigure({
  look,
  pose,
  x,
  y,
  scale = 1,
  rear = false,
  costume,
  nearArmOnly = false,
  shoulderWidth = 1,
}: {
  look: StickFigureLook;
  pose: StickFigurePose;
  x: number;
  y: number;
  scale?: number;
  rear?: boolean;
  costume?: StickFigureCostume;
  nearArmOnly?: boolean;
  shoulderWidth?: number;
}) {
  const id = useId();
  const color = look.palette;
  const turn = rear ? 0.15 : clamp(Math.abs(pose.turn) / 90);
  const facing = pose.turn < 0 ? -1 : 1;
  const chestHalf = mix(40, 23, turn) * shoulderWidth;
  const chestX = pose.lean;
  const top = -98 - pose.lift;
  const hem = -pose.lift * 0.28;
  const zip = chestX * 0.6 + facing * mix(0, 21, turn);
  const hip = mix(15, 6, turn);
  const farY = top + mix(4, 11, turn);
  const nearY = top + 5;
  const farShoulder: Point = [chestX + chestHalf, farY];
  const nearShoulder: Point = [chestX - chestHalf, nearY];
  if (nearArmOnly) return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Sleeve shoulder={nearShoulder} arm={pose.left} color={color} shaded={false} hand={costume?.nearHand} />
    </g>
  );
  const jacket = `M ${chestX - 13} ${top - 10} Q ${chestX - chestHalf - 2} ${top - 9} ${chestX - chestHalf - 5} ${top + 8} Q ${-chestHalf - 2} -45 -29 ${hem - 7} Q -28 ${hem + 3} -18 ${hem + 3} Q 2 ${hem + 7} 25 ${hem + 1} Q 29 ${hem - 1} 30 ${hem - 10} Q ${chestHalf + 2} -48 ${chestX + chestHalf + 4} ${top + 10} Q ${chestX + chestHalf + 5} ${top - 4} ${chestX + 14} ${top - 11} Z`;
  return (
    <g
      data-rig={look.id}
      transform={`translate(${x} ${y}) scale(${scale})`}
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={`${id}-jacket`} x1="0" y1="0" x2=".83" y2="1">
          <stop stopColor={color.jacketLight} />
          <stop offset=".38" stopColor={color.jacket} />
          <stop offset="1" stopColor={color.jacketShade} />
        </linearGradient>
        <linearGradient id={`${id}-pants`} x1="0" x2="1" y1="0" y2="0">
          <stop offset=".42" stopColor={color.trouser} />
          <stop offset="1" stopColor={color.trouserShade} />
        </linearGradient>
        <clipPath id={`${id}-jacket-edge`}>
          <path d={jacket} />
        </clipPath>
      </defs>
      <Leg
        hip={[hip, hem]}
        knee={pose.knees[1]}
        foot={pose.feet[1]}
        far
        color={color}
        toe={1}
      />
      <Leg
        hip={[-hip, hem]}
        knee={pose.knees[0]}
        foot={pose.feet[0]}
        far={false}
        color={color}
        toe={turn < 0.5 ? mix(-1, -0.52, turn * 2) : mix(0.52, 1, turn * 2 - 1)}
      />
      <path
        d="M -26 -6 L 25 -6 Q 27 1 20 11 Q 6 14 1 16 Q -9 14 -25 13 Z"
        fill={`url(#${id}-pants)`}
      />
      <path
        d="M 0 8 Q 0 14 -3 19"
        fill="none"
        stroke={color.trouserShade}
        strokeWidth="1.2"
      />
      <Sleeve shoulder={farShoulder} arm={pose.right} color={color} shaded />
      <path
        d={jacket}
        fill={`url(#${id}-jacket)`}
        stroke={color.ink}
        strokeWidth="3"
      />
      <g clipPath={`url(#${id}-jacket-edge)`} fill="none" strokeLinecap="round">
        <path
          d={`M ${chestX - chestHalf + 1} ${top + 5} Q ${chestX - 29} ${top + 24} -28 -36 M ${chestX + chestHalf} ${top + 8} Q ${chestX + 29} ${top + 26} 29 -36`}
          stroke={color.jacketShade}
          strokeWidth="2"
        />
        <path
          d={`M -25 -24 Q -14 -26 -8 -33 M 24 -23 Q 17 -22 12 -31 M -28 ${hem - 4} Q -2 ${hem + 1} 28 ${hem - 4}`}
          stroke={color.jacketLight}
          strokeWidth="1.5"
          opacity=".83"
        />
        <path
          d={`M ${chestX - chestHalf} ${top + 2} Q ${chestX - 33} ${top - 5} ${chestX - 13} ${top - 8}`}
          stroke="#c28c9c"
          opacity=".49"
          strokeWidth="2.5"
        />
        {rear ? (
          <path
            d={`M ${chestX - 34} ${top + 2} Q ${chestX} ${top + 15} ${chestX + 35} ${top + 2} M ${chestX - 11} ${top + 12} Q ${chestX - 2} ${top + 45} ${chestX - 9} -22 M -22 -16 Q 3 -20 22 -13`}
            stroke={color.jacketShade}
            strokeWidth="2.8"
          />
        ) : costume?.chest ? (
          <g transform={`translate(${zip} ${top})`}>{costume.chest}</g>
        ) : (
          <g>
            <path
              d={`M ${zip} ${top - 11} C ${zip + 3} ${top + 2} ${zip + 13} ${top + 15} ${zip} ${top + 34} C ${zip - 8} ${top + 26} ${zip - 16} ${top + 6} ${zip - 22} ${top - 4} Z`}
              fill={color.shirt}
              stroke={color.jacketLight}
              strokeWidth="2"
            />
            <path
              d={`M ${zip} ${top + 31} Q ${zip - 2} ${top + 65} ${zip * 0.86} ${hem + 5}`}
              stroke={color.jacketShade}
              strokeWidth="4.5"
            />
            <path
              d={`M ${zip} ${top + 31} Q ${zip - 2} ${top + 65} ${zip * 0.86} ${hem + 5}`}
              stroke={color.jacketLight}
              strokeWidth="1.3"
              strokeDasharray="1 2"
            />
            <path
              d={`M ${zip - 2} ${top + 35} l -1 6 q 3 3 6 0 l -1 -6 Z`}
              fill={color.metal}
              stroke={color.ink}
              strokeWidth="1.3"
            />
            <path
              d={`M ${zip - 19} ${top - 2} Q ${zip - 12} ${top + 16} ${zip - 2} ${top + 25} Q ${zip + 4} ${top + 17} ${zip + 6} ${top + 2}`}
              stroke={color.metal}
              strokeWidth="1.75"
            />
            <path
              d={`M ${zip - 2} ${top + 23} l 3 3 l -2 4 l -4 -3 Z`}
              fill={color.metal}
              stroke={color.ink}
              strokeWidth=".75"
            />
          </g>
        )}
      </g>
      <Sleeve
        shoulder={nearShoulder}
        arm={pose.left}
        color={color}
        shaded={false}
        hand={costume?.nearHand}
      />
      <path
        d={`M ${chestX - 14} ${top - 23} Q ${chestX} ${top - 11} ${chestX + 14} ${top - 23} L ${chestX + 12} ${top + 1} Q ${chestX + 2} ${top + 8} ${chestX - 12} ${top} Z`}
        fill={color.skinShade}
        stroke={color.ink}
        strokeWidth="1.8"
      />
      {rear ? (
        <g
          transform={`translate(${chestX + 3} ${top - 53}) rotate(${pose.tilt})`}
        >
          <path
            d="M -45 -26 Q -50 -47 -32 -60 C -16 -74 15 -75 33 -60 Q 48 -49 47 -26 L 42 14 Q 34 38 17 50 Q 2 57 -19 49 Q -39 36 -44 15 Z"
            fill={color.skinShade}
            stroke={color.ink}
            strokeWidth="3"
          />
          <path
            d="M -43 -26 Q -46 -53 -24 -64 Q 3 -77 29 -62 Q 49 -50 45 -24 L 39 18 Q 31 29 23 33 L 19 43 Q 4 48 -16 43 L -21 36 Q -35 31 -41 14 Z"
            fill={color.hairFade}
          />
          <path
            d="M -43 -22 C -54 -39 -43 -57 -32 -63 C -18 -76 17 -76 33 -64 C 46 -58 52 -42 46 -25 L 41 -9 Q 29 -19 13 -14 L -23 -11 Q -36 -11 -43 -22 Z"
            fill={color.hair}
          />
          <path
            d="M -34 -47 Q -11 -68 21 -61 M -32 -42 Q -12 -58 9 -59 M -34 4 Q 4 24 37 1"
            fill="none"
            stroke={color.hairLight}
            strokeWidth="2.1"
            opacity=".65"
          />
          <path
            d="M -32 18 Q -5 30 34 15 M -24 27 Q 8 39 27 25"
            fill="none"
            stroke={color.hair}
            strokeWidth="2.8"
            opacity=".26"
          />
          <path
            d="M -44 -6 Q -56 -11 -53 2 Q -51 14 -43 16 M 45 -8 Q 54 -12 52 1 Q 50 13 43 15"
            fill={color.skinShade}
            stroke={color.ink}
            strokeWidth="2"
          />
        </g>
      ) : (
        <Head
          look={look}
          pose={pose}
          x={chestX + facing * Math.sin(degrees(pose.turn)) * 5}
          y={top - 53}
          id={id}
          costume={costume}
        />
      )}
    </g>
  );
}
