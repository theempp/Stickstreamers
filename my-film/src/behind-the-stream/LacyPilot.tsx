import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CourtShot, ease, type Shot } from "./CourtShots";
import edit from "./pilot-timeline.json";

const pink = "#f69abb";
const paper = "#fff2e7";
const ink = "#171223";
const sans = "Arial, sans-serif";

type EditorialShot = Shot | "title" | "chalk" | "compare" | "credit";
type Beat = {
  start: number;
  end: number;
  shot: EditorialShot;
  from?: number;
  to?: number;
  pull?: boolean;
  label?: string;
  text?: string;
  textFrom?: number;
};
const beats = edit.shots as Beat[];
export const pilotFrames = Math.round(edit.duration * edit.fps);

function Title({ vertical, t }: { vertical: boolean; t: number }) {
  const reveal = ease(t * 4);
  return (
    <>
      <CourtShot shot="wide" t={0.28 + t * 0.22} vertical={vertical} />
      <AbsoluteFill
        style={{
          background: vertical
            ? "linear-gradient(180deg, #141120 4%, #141120eb 22%, #14112000 65%)"
            : "linear-gradient(90deg, #141120 0%, #141120e8 30%, #14112000 77%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: vertical ? 255 : 339,
          left: vertical ? 76 : 104,
          color: paper,
          opacity: reveal,
          transform: `translateY(${(1 - reveal) * 23}px)`,
        }}
      >
        <div
          style={{
            color: pink,
            fontSize: vertical ? 33 : 31,
            fontWeight: 800,
            letterSpacing: 6,
            marginBottom: 20,
          }}
        >
          BEHIND THE STREAM
        </div>
        <div
          style={{
            fontSize: vertical ? 113 : 134,
            fontWeight: 900,
            letterSpacing: -7,
            lineHeight: 0.92,
          }}
        >
          Lacy’s shot
        </div>
        <div
          style={{
            width: 122,
            height: 7,
            background: pink,
            marginTop: 34,
            transform: "skewX(-20deg)",
          }}
        />
      </div>
    </>
  );
}

function Chalk({ t, vertical }: { t: number; vertical: boolean }) {
  const w = vertical ? 1080 : 1920;
  const h = vertical ? 1920 : 1080;
  const scale = vertical ? 1.47 : 1.24;
  const angle = vertical ? -90 : 0;
  const draw = ease(t * 1.57);
  const x =
    290 * (1 - draw) ** 2 + 2 * 566 * draw * (1 - draw) + 932 * draw ** 2;
  const y = 316 - 482 * draw * (1 - draw);
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-label="Chalk diagram showing the route from half court to the basket"
    >
      <defs>
        <radialGradient id="chalk-light">
          <stop stopColor="#2e2838" />
          <stop offset="1" stopColor="#14111d" />
        </radialGradient>
        <pattern
          id="chalk-grain"
          width="37"
          height="29"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 4 5 l 6 1 M 20 11 h 7 M 11 23 l 4 1 M 33 26 h 3"
            stroke="#d4b6ca"
            strokeWidth="1"
            opacity=".13"
          />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#chalk-light)" />
      <rect width={w} height={h} fill="url(#chalk-grain)" />
      <g
        transform={`translate(${w / 2} ${vertical ? 771 : 520}) rotate(${angle}) scale(${scale}) translate(-610 -316)`}
      >
        <g
          fill="none"
          stroke="#f4dbe0"
          strokeWidth="4"
          opacity=".88"
          strokeLinecap="round"
        >
          <path d="M 265 87 Q 630 81 991 87 L 1003 552 Q 639 560 267 550 Z M 266 88 L 267 550" />
          <path d="M 268 201 C 428 202 425 443 268 441 M 992 144 Q 749 157 739 319 Q 749 478 998 494" />
          <path d="M 996 241 L 839 239 L 837 398 L 997 403 Z M 839 243 A 78 78 0 0 0 838 397" />
          <path d="M 966 286 V 353 M 968 317 H 946" />
        </g>
        <path
          d="M 290 316 Q 566 75 932 316"
          fill="none"
          stroke={pink}
          strokeWidth="6"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 * (1 - draw)}
          strokeLinecap="round"
        />
        <circle cx={x} cy={y} r="11" fill={pink} stroke={ink} strokeWidth="3" />
        <circle
          cx="290"
          cy="316"
          r="20"
          fill="none"
          stroke={pink}
          strokeWidth="4"
          opacity=".72"
        />
        <circle
          cx="932"
          cy="319"
          r="19"
          fill="none"
          stroke={pink}
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}

function Comparison({ vertical, t }: { vertical: boolean; t: number }) {
  const panel: React.CSSProperties = {
    position: "relative",
    overflow: "hidden",
    border: "2px solid #d68fa279",
    borderRadius: 14,
    minWidth: 0,
    minHeight: 0,
  };
  const label: React.CSSProperties = {
    background: ink,
    color: paper,
    fontWeight: 850,
    fontSize: vertical ? 38 : 41,
    position: "absolute",
    left: 27,
    top: 26,
    borderRadius: 8,
    padding: "10px 18px",
  };
  return (
    <AbsoluteFill
      style={{
        background: "#171223",
        display: "grid",
        gap: 19,
        gridTemplateColumns: vertical ? "1fr" : "1fr 1fr",
        gridTemplateRows: vertical ? "1fr 1fr" : "1fr",
        padding: vertical ? "179px 108px 352px 75px" : "160px 83px 160px",
      }}
    >
      <div style={panel}>
        <AbsoluteFill style={{ transform: "scale(1.43)" }}>
          <CourtShot shot="wrist" t={0.14 + 0.19 * t} />
        </AbsoluteFill>
        <div style={label}>The wrist</div>
      </div>
      <div style={panel}>
        <AbsoluteFill style={{ transform: "scale(1.38)" }}>
          <CourtShot shot="rim" t={0.445 + 0.205 * t} />
        </AbsoluteFill>
        <div style={label}>The net</div>
      </div>
    </AbsoluteFill>
  );
}

function Credits({ vertical, t }: { vertical: boolean; t: number }) {
  const fade = ease(t * 8) * (1 - ease((t - 0.86) / 0.14));
  return (
    <AbsoluteFill
      style={{
        color: paper,
        background:
          "radial-gradient(ellipse at 22% 79%, #533047 0%, #231929 45%, #14111d 83%)",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <div
        style={{
          opacity: fade,
          transform: vertical ? "translate(-12px,-82px)" : undefined,
          width: vertical ? 856 : 1400,
        }}
      >
        <div
          style={{
            color: pink,
            fontWeight: 850,
            letterSpacing: 6,
            fontSize: vertical ? 29 : 28,
          }}
        >
          BEHIND THE STREAM
        </div>
        <div
          style={{
            marginTop: 20,
            fontWeight: 900,
            letterSpacing: -5,
            fontSize: vertical ? 94 : 119,
            lineHeight: 1,
          }}
        >
          Lacy’s shot
        </div>
        <div
          style={{
            height: 5,
            width: 98,
            background: pink,
            margin: "34px auto 41px",
          }}
        />
        <div style={{ fontWeight: 700, fontSize: vertical ? 43 : 44 }}>
          Original clip by Adapt
        </div>
        <div
          style={{
            color: "#efd6de",
            fontSize: vertical ? 32 : 34,
            marginTop: 15,
          }}
        >
          youtube.com/@Adapt
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Scene({ beat, vertical }: { beat: Beat; vertical: boolean }) {
  const { fps } = useVideoConfig();
  const seconds = useCurrentFrame() / fps;
  const position = seconds / (beat.end - beat.start);
  const t = (beat.from ?? 0) + ((beat.to ?? 1) - (beat.from ?? 0)) * position;
  const textOffset = (beat.textFrom ?? beat.start) - beat.start;
  const visible = seconds >= textOffset;
  const shot = beat.shot;
  return (
    <AbsoluteFill style={{ background: ink, fontFamily: sans }}>
      {shot === "title" ? (
        <Title vertical={vertical} t={t} />
      ) : shot === "chalk" ? (
        <Chalk t={t} vertical={vertical} />
      ) : shot === "compare" ? (
        <Comparison t={t} vertical={vertical} />
      ) : shot === "credit" ? (
        <Credits t={t} vertical={vertical} />
      ) : (
        <CourtShot shot={shot} t={t} vertical={vertical} pull={beat.pull} />
      )}
      {!vertical && shot !== "credit" && (
        <AbsoluteFill
          style={{
            borderTop: "15px solid #0f0c17",
            borderBottom: "15px solid #0f0c17",
            pointerEvents: "none",
          }}
        />
      )}
      {beat.label && (
        <div
          style={{
            position: "absolute",
            left: vertical ? 75 : 85,
            top: vertical ? 127 : 67,
            padding: "11px 18px",
            borderRadius: 8,
            color: paper,
            background: "#171223e8",
            fontSize: vertical ? 27 : 24,
            fontWeight: 850,
            letterSpacing: 3,
          }}
        >
          {beat.label}
        </div>
      )}
      {beat.text && visible && (
        <div
          style={{
            position: "absolute",
            bottom: vertical ? 442 : 83,
            left: vertical ? 74 : 85,
            right: vertical ? 114 : 85,
            textAlign: "center",
            opacity: ease((seconds - textOffset + 0.08) * 7),
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: vertical ? "19px 25px" : "15px 25px",
              maxWidth: vertical ? 886 : 1400,
              color: paper,
              background: "#171223ed",
              borderRadius: 12,
              fontSize: vertical ? 53 : 51,
              lineHeight: 1.07,
              fontWeight: 850,
              letterSpacing: -1.5,
            }}
          >
            {beat.text}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
}

export function LacyPilot({ vertical = false }: { vertical?: boolean }) {
  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      {beats.map((beat) => (
        <Sequence
          name={beat.shot}
          key={beat.start}
          from={Math.round(beat.start * edit.fps)}
          durationInFrames={
            Math.round(beat.end * edit.fps) - Math.round(beat.start * edit.fps)
          }
          premountFor={0}
        >
          <Scene beat={beat} vertical={vertical} />
        </Sequence>
      ))}
      <Audio
        src={staticFile("behind-the-stream/lacy-pilot-sound-design.wav")}
      />
    </AbsoluteFill>
  );
}
