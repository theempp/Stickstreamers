import { memo } from "react";
import { useCurrentFrame } from "remotion";
import { Court } from "./Court";
import { front, performancePose, profile, referencePose } from "./lacy-poses";
import { lacyLook } from "./looks/lacy-adapt-cb0Szw31nBo-0018500-v01";
import { mix, StickFigure, type StickFigurePose } from "./rig";

export type Shot =
  | "wide"
  | "gather"
  | "grip"
  | "release"
  | "wrist"
  | "watch"
  | "flight"
  | "rim"
  | "turn"
  | "grin"
  | "payoff";
const HeldCourt = memo(Court);

export const ease = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

const rearWatch: StickFigurePose = {
  ...front,
  turn: 16,
  tilt: -6,
  lean: 9,
  smile: 0,
  left: { elbow: [-61, -63], wrist: [-48, -34], palm: 132, spread: 0.38 },
  right: { elbow: [52, -91], wrist: [66, -77], palm: 52, spread: 0.32 },
};

function gatherPose(t: number): StickFigurePose {
  return {
    ...rearWatch,
    tilt: mix(3, -10, t),
    lean: mix(4, 9, t),
    lift: mix(-9, 6, t),
    left: {
      elbow: [mix(-52, -37, t), mix(-52, -143, t)],
      wrist: [mix(-21, 10, t), mix(-80, -207, t)],
      palm: mix(-55, 79, t),
      spread: 0.65,
    },
    right: {
      elbow: [mix(56, 63, t), mix(-57, -137, t)],
      wrist: [mix(20, 40, t), mix(-85, -200, t)],
      palm: mix(-106, -3, t),
      spread: 0.72,
    },
  };
}

export function Ball({
  x,
  y,
  r,
  rotation = 0,
}: {
  x: number;
  y: number;
  r: number;
  rotation?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${r / 20})`}>
      <circle r="20" fill="#dc8056" stroke="#3a2230" strokeWidth="2.7" />
      <path
        d="M -17 3 Q -9 -12 7 -17 A 19 19 0 0 0 -17 3Z"
        fill="#ffd09c"
        opacity=".58"
      />
      <path
        d="M -19 -2 Q 0 -12 19 4 M -15 12 Q -1 6 7 -18 M 4 19 Q 14 7 16 -11"
        fill="none"
        stroke="#69363a"
        strokeWidth="1.85"
      />
      <path d="M -6 17 Q 8 20 17 9 Q 12 19 2 19 Z" fill="#9c4d47" />
    </g>
  );
}

export function BallFlight({ progress }: { progress: number }) {
  const x = mix(930, 1426, progress);
  const y = mix(225, 456, progress) - Math.sin(progress * Math.PI) * 175;
  return (
    <Ball
      x={x}
      y={y}
      r={mix(36, 15, progress)}
      rotation={25 - progress * 420}
    />
  );
}

const camera = {
  wide: { tv: [965, 540, 1], phone: [1080, 535, 0.84] },
  gather: { tv: [823, 548, 1.68], phone: [838, 527, 1.56] },
  grip: { tv: [974, 478, 3.34], phone: [970, 490, 2.55] },
  release: { tv: [1010, 536, 1.09], phone: [1055, 494, 0.88] },
  wrist: { tv: [957, 267, 3.08], phone: [932, 302, 2.64] },
  watch: { tv: [812, 453, 1.85], phone: [810, 444, 1.51] },
  flight: { tv: [1218, 408, 1.42], phone: [1201, 477, 1.06] },
  rim: { tv: [1429, 450, 2.65], phone: [1429, 462, 1.9] },
  turn: { tv: [901, 520, 1.45], phone: [915, 541, 1.18] },
  grin: { tv: [940, 496, 1.71], phone: [944, 517, 1.26] },
  payoff: { tv: [1032, 553, 1.015], phone: [932, 573, 0.78] },
} as const;

function Courtside({
  celebration,
  time,
}: {
  celebration: boolean;
  time: number;
}) {
  return (
    <g>
      {[522, 620, 1089, 1167, 1254, 1358, 1551, 1615, 1706].map((x, i) => {
        const rise = celebration
          ? (3 + (i % 3) * 4) * ease(time * 2.4 - i * 0.11)
          : 0;
        const lift = rise * (1 + Math.sin(time * 3 + i) * 0.15);
        const shirt = ["#433443", "#51435b", "#342c40", "#70607a"][i % 4];
        return (
          <g
            key={x}
            transform={`translate(${x} ${576 - lift}) scale(${0.69 + (i % 4) * 0.13})`}
            opacity=".83"
          >
            <ellipse
              cx="0"
              cy="48"
              rx="29"
              ry="6"
              fill="#26182d"
              opacity=".48"
            />
            <path
              d="M -11 9 L -14 47 M 10 10 L 15 47"
              stroke="#231e31"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M -16 -25 L -21 11 Q -6 16 20 10 L 16 -25 Q 4 -33 -16 -25 Z"
              fill={shirt}
              stroke="#282030"
              strokeWidth="3"
            />
            <path
              d={
                celebration && i % 3 !== 1
                  ? `M -13 -22 L -28 ${-40 - lift} l -8 -12 M 15 -22 L 28 ${-46 - lift} l 3 -11`
                  : "M -14 -22 L -26 2 L -27 14 M 13 -23 L 27 1 L 22 11"
              }
              stroke={shirt}
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <ellipse
              cy="-38"
              rx="10"
              ry="12"
              fill={i % 2 ? "#ac796d" : "#7a5354"}
              stroke="#2d2231"
              strokeWidth="3"
            />
          </g>
        );
      })}
    </g>
  );
}

export function CourtShot({
  shot,
  t,
  vertical = false,
  pull = false,
}: {
  shot: Shot;
  t: number;
  vertical?: boolean;
  pull?: boolean;
}) {
  const width = vertical ? 1080 : 1920;
  const height = vertical ? 1920 : 1080;
  const [cx, cy, zoom] = camera[shot][vertical ? "phone" : "tv"];
  const narrationSpace = vertical ? 1.34 : 1;
  const push =
    zoom *
    narrationSpace *
    (pull ? mix(1.19, 0.91, ease(t)) : 1 + 0.052 * ease(t));
  const viewsAction = shot !== "flight" && shot !== "rim";
  const celebration = shot === "turn" || shot === "grin" || shot === "payoff";
  const rear =
    shot === "wide" ||
    shot === "gather" ||
    shot === "release" ||
    shot === "wrist";
  const gather = ease(shot === "wide" ? t * 0.69 : t);
  const flight = mix(0.59, 1, t);
  const rimBallY =
    t < 0.48 ? mix(304, 455, t / 0.48) : 455 + (t - 0.48) * (t - 0.48) * 690;
  const courtTime = shot === "rim" ? 1.27 + t * 0.75 : celebration ? 2.4 : 0;
  const releaseTime = t * 0.95;
  const hold = referencePose(
    {
      ...profile,
      ...rearWatch,
      turn: 68,
      headTurn: 84,
      tilt: mix(-8, -15, ease(t)),
      gaze: [0.84, -0.66],
    },
    t * 3,
    0,
  );
  const grip: StickFigurePose = {
    ...profile,
    gaze: [0.74, 0.18],
    smile: 0,
    tilt: mix(10, -9, gather),
    left: {
      elbow: [27, -49],
      wrist: [mix(59, 86, gather), mix(-87, -133, gather)],
      palm: 101,
      spread: 0.77,
    },
    right: {
      elbow: [38, -55],
      wrist: [mix(71, 100, gather), mix(-76, -118, gather)],
      palm: 86,
      spread: 0.66,
    },
  };
  const celebrationTime =
    shot === "turn"
      ? mix(1.7, 2.76, t)
      : (shot === "grin" ? 2.76 : 3.45) + t * 2.9;
  const pose = celebration
    ? performancePose(celebrationTime)
    : shot === "watch"
      ? hold
      : shot === "grip"
        ? grip
        : shot === "release" || shot === "wrist"
          ? performancePose(releaseTime)
          : gatherPose(gather);
  const heroX = celebration ? 932 + Math.sin(t * Math.PI) * 14 : 820;
  const heroY = celebration ? 730 - Math.sin(t * Math.PI) * 11 : 713;
  const scale = celebration ? 2.5 : 2.27;
  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${width} ${height}`}
      aria-label={shot}
    >
      <defs>
        <radialGradient id="pilot-shadow">
          <stop stopColor="#37243a" stopOpacity=".58" />
          <stop offset="1" stopColor="#50334d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pilot-seat-light" x2="0" y2="1">
          <stop stopColor="#0b0916" stopOpacity=".3" />
          <stop offset=".28" stopColor="#0b0916" stopOpacity="0" />
          <stop offset=".8" stopColor="#0b0916" stopOpacity="0" />
          <stop offset="1" stopColor="#0b0916" stopOpacity=".34" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="#151021" />
      <g
        transform={`translate(${width / 2} ${height / 2}) scale(${push}) translate(${-cx} ${-cy})`}
      >
        <HeldCourt seconds={courtTime} portrait={vertical} />
        <Courtside celebration={celebration} time={t * 2} />
        {(shot === "wide" || shot === "gather") && (
          <Ball
            x={820 + mix(43, 25, gather) * scale}
            y={713 + mix(-90, -224, gather) * scale}
            r={35}
            rotation={-20 + gather * 22}
          />
        )}
        {viewsAction && (
          <>
            <ellipse
              cx={heroX}
              cy={heroY + scale * 112}
              rx={160}
              ry={25}
              fill="url(#pilot-shadow)"
            />
            <StickFigure
              look={lacyLook}
              pose={pose}
              rear={rear}
              x={heroX}
              y={heroY}
              scale={scale}
            />
          </>
        )}
        {shot === "grip" && (
          <Ball
            x={820 + mix(75, 98, gather) * scale}
            y={713 + mix(-94, -135, gather) * scale}
            r={37}
            rotation={-20 + gather * 22}
          />
        )}
        {(shot === "release" || shot === "wrist") && (
          <BallFlight progress={mix(0, 0.59, t)} />
        )}
        {shot === "flight" && <BallFlight progress={flight} />}
        {shot === "rim" && (
          <>
            <Ball
              x={1426 + (t - 0.48) * 9}
              y={rimBallY}
              r={17}
              rotation={-160 - t * 275}
            />
            <path
              d="M 1399 456 Q 1426 469 1453 456"
              fill="none"
              stroke="#ff936d"
              strokeWidth="3.5"
            />
            {t > 0.46 && t < 0.8 && (
              <path
                d="M 1405 464 L 1428 490 M 1416 466 L 1435 488 M 1445 463 L 1419 487 M 1435 466 L 1425 490 M 1408 472 Q 1425 479 1445 472"
                fill="none"
                stroke="#f6dbeb"
                strokeWidth="1.15"
                opacity=".76"
              />
            )}
          </>
        )}
      </g>
      <rect width={width} height={height} fill="url(#pilot-seat-light)" />
      {shot === "rim" && (
        <rect
          width={width}
          height={height}
          fill="#55d27b"
          opacity={0.22 * Math.max(0, 1 - Math.abs(t - 0.53) / 0.062)}
        />
      )}
    </svg>
  );
}

export function LacyFrameReview() {
  const frame = useCurrentFrame();
  const shot =
    frame < 30
      ? "release"
      : frame < 60
        ? "watch"
        : frame < 90
          ? "payoff"
          : "rim";
  const t = frame < 30 ? 0.14 : frame < 60 ? 0.6 : frame < 90 ? 0.48 : 0.52;
  return <CourtShot shot={shot} t={t} />;
}
