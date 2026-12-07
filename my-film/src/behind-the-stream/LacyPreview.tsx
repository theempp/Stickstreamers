import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Court } from "./Court";
import {
  front,
  performancePose,
  profile,
  referencePose,
  threeQuarter,
} from "./lacy-poses";
import { lacyLook } from "./looks/lacy-adapt-cb0Szw31nBo-0018500-v01";
import { mix, StickFigure } from "./rig";

const cream = "#fff1e1";
const pink = "#f38cb7";
const mono = "Consolas, monospace";
const sans = "Arial, sans-serif";

const views = [
  {
    title: "FRONT",
    angle: "0°",
    pose: front,
    x: 76,
    glow: "#62434e",
    field: "#312a39",
  },
  {
    title: "THREE-QUARTER",
    angle: "43°",
    pose: threeQuarter,
    x: 678,
    glow: "#4c425b",
    field: "#282838",
  },
  {
    title: "SIDE",
    angle: "90°",
    pose: profile,
    x: 1280,
    glow: "#67434f",
    field: "#322634",
  },
];

function Turnaround() {
  const { fps } = useVideoConfig();
  const seconds = useCurrentFrame() / fps;
  return (
    <svg
      viewBox="0 0 1920 1080"
      width="100%"
      height="100%"
      aria-label="Lacy in front, three-quarter, and side views"
    >
      <defs>
        <linearGradient id="sheet-bg" x2=".65" y2="1">
          <stop stopColor="#201c2b" />
          <stop offset="1" stopColor="#161421" />
        </linearGradient>
        {views.map(({ title, glow, field }, i) => (
          <radialGradient
            key={title}
            id={`sheet-panel-${i}`}
            cx=".48"
            cy=".36"
            r=".72"
          >
            <stop stopColor={glow} />
            <stop offset="1" stopColor={field} />
          </radialGradient>
        ))}
        <radialGradient id="sheet-shadow">
          <stop stopColor="#100e1c" stopOpacity=".62" />
          <stop offset="1" stopColor="#100e1c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#sheet-bg)" />
      <text
        x="77"
        y="79"
        fill={pink}
        fontFamily={mono}
        fontWeight="bold"
        fontSize="23"
        letterSpacing="4"
      >
        BEHIND THE STREAM
      </text>
      <text
        x="70"
        y="183"
        fill={cream}
        fontFamily={sans}
        fontWeight="800"
        fontSize="110"
        letterSpacing="-6"
      >
        Lacy
      </text>
      <text
        x="1843"
        y="160"
        fill="#dad0de"
        fontFamily={mono}
        fontSize="24"
        textAnchor="end"
        letterSpacing="2"
      >
        CHARACTER PREVIEW / V01
      </text>
      <path d="M 77 211 H 1843" stroke="#63475c" strokeWidth="2" />
      <path d="M 77 211 H 204" stroke={pink} strokeWidth="3" />
      {views.map(({ title, angle, pose, x }, i) => (
        <g key={title} transform={`translate(${x} 241)`}>
          <rect
            width="564"
            height="729"
            rx="10"
            fill={`url(#sheet-panel-${i})`}
            stroke="#785d70"
            strokeWidth="1.3"
          />
          <path
            d="M 25 81 H 539 M 25 673 H 539"
            stroke="#eabbcc"
            opacity=".26"
          />
          <path
            d="M 32 395 H 532 M 282 91 V 659"
            stroke="#f7d3dd"
            strokeDasharray="5 8"
            opacity=".12"
          />
          <circle
            cx="282"
            cy="251"
            r="137"
            fill="none"
            stroke="#f6c9d8"
            strokeWidth="1.5"
            opacity=".21"
          />
          <circle
            cx="282"
            cy="251"
            r="152"
            fill="none"
            stroke="#f6c9d8"
            strokeDasharray="3 13"
            opacity=".19"
          />
          <text
            x="26"
            y="49"
            fill={cream}
            fontFamily={mono}
            fontSize="24"
            fontWeight="bold"
            letterSpacing="2"
          >
            {title}
          </text>
          <text
            x="539"
            y="49"
            fill="#e6a5c0"
            fontFamily={mono}
            fontSize="21"
            textAnchor="end"
          >
            {angle}
          </text>
          <ellipse
            cx="282"
            cy="659"
            rx="145"
            ry="16"
            fill="url(#sheet-shadow)"
          />
          <StickFigure
            look={lacyLook}
            pose={referencePose(pose, seconds, i)}
            x={282}
            y={462}
            scale={1.54}
          />
        </g>
      ))}
      <text
        x="77"
        y="1023"
        fill="#bfb2c5"
        fontFamily={mono}
        fontSize="21"
        letterSpacing=".9"
      >
        WARDROBE REFERENCE · ADAPT / 00:18.50
      </text>
      <text
        x="1843"
        y="1023"
        fill="#e6a5c0"
        fontFamily={mono}
        fontSize="21"
        textAnchor="end"
        letterSpacing="1"
      >
        TURNAROUND
      </text>
    </svg>
  );
}

const ease = (progress: number) => {
  const value = Math.min(1, Math.max(0, progress));
  return value * value * (3 - 2 * value);
};

function Basketball({ seconds }: { seconds: number }) {
  const t = Math.min(1, seconds / 1.6);
  const drop = Math.max(0, seconds - 1.6);
  const x = mix(1038, 1427, t) + drop * 16;
  const y = mix(129, 448, t) - Math.sin(t * Math.PI) * 142 + drop * 235;
  const size = mix(0.96, 0.32, t);
  return (
    <g
      opacity={1 - ease((drop - 0.27) / 0.25)}
      transform={`translate(${x} ${y}) scale(${size}) rotate(${-40 + seconds * 320})`}
    >
      <circle r="20" fill="#e68c60" stroke="#3c2534" strokeWidth="3.1" />
      <path
        d="M -15 -11 Q -1 -16 11 -12"
        fill="none"
        stroke="#ffc18b"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M -19 -5 Q -1 -4 17 9 M -15 13 Q 1 -14 10 -17 M -2 -20 Q 12 -8 13 13"
        fill="none"
        stroke="#813e3d"
        strokeWidth="1.7"
      />
    </g>
  );
}

function ActingTest() {
  const { fps } = useVideoConfig();
  const seconds = useCurrentFrame() / fps;
  const reveal = ease((seconds - 1.88) / 2.65);
  const shift = ease((seconds - 1.64) / 1.15);
  const x = mix(855, 909, shift);
  const y = mix(659, 684, shift);
  const camera = mix(1, 1.38, reveal);
  const rimAccent = 0.16 * (1 - ease(Math.abs(seconds - 1.63) / 0.16));
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1920 1080"
      aria-label="Lacy follows through, watches the ball go in, then spreads his arms and grins"
    >
      <defs>
        <radialGradient id="figure-shadow">
          <stop stopColor="#69405b" stopOpacity=".56" />
          <stop offset="1" stopColor="#875568" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="action-title-shade" x2="0" y2="1">
          <stop stopColor="#181322" stopOpacity=".83" />
          <stop offset="1" stopColor="#171120" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g
        transform={`translate(960 523) scale(${camera}) translate(${-960 + reveal * 47} -523)`}
      >
        <Court seconds={seconds} />
        {seconds < 2.13 && <Basketball seconds={seconds} />}
        <ellipse
          cx={x}
          cy={y + 249}
          rx="172"
          ry="25"
          fill="url(#figure-shadow)"
        />
        <StickFigure
          look={lacyLook}
          pose={performancePose(seconds)}
          x={x}
          y={y}
          scale={2.1}
        />
      </g>
      <rect width="1920" height="173" fill="url(#action-title-shade)" />
      <rect width="1920" height="1080" fill="#4bc487" opacity={rimAccent} />
      <path
        d="M 0 0 H 1920 V 18 H 0 Z M 0 1062 H 1920 V 1080 H 0 Z"
        fill="#151120"
      />
      <text
        x="76"
        y="92"
        fill={pink}
        fontFamily={mono}
        fontWeight="bold"
        fontSize="23"
        letterSpacing="3.5"
      >
        BEHIND THE STREAM
      </text>
      <text
        x="1844"
        y="92"
        fill={cream}
        fontFamily={mono}
        textAnchor="end"
        fontSize="22"
        letterSpacing="2"
      >
        FOLLOW-THROUGH TO GRIN
      </text>
    </svg>
  );
}

export function LacyPreview() {
  const { fps } = useVideoConfig();
  const turnaroundFrames = Math.round(fps * 3.4);
  return (
    <AbsoluteFill style={{ backgroundColor: "#161421" }}>
      <Sequence name="Lacy turnaround" durationInFrames={turnaroundFrames}>
        <Turnaround />
      </Sequence>
      <Sequence name="Court acting test" from={turnaroundFrames}>
        <ActingTest />
      </Sequence>
      <Audio src={staticFile("behind-the-stream/lacy-preview-v01.wav")} />
    </AbsoluteFill>
  );
}
