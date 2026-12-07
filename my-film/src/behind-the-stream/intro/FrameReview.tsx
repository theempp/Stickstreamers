import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PlayerFigure } from "./Players";
import {
  Chair,
  ConsoleKeys,
  Desk,
  EditRoom,
  Finish,
  ForegroundRail,
  LightAndTexture,
  StreamRoom,
} from "./Rooms";

const cream = "#fff0cf";
const letters = "Bahnschrift, Arial, sans-serif";
const mono = "Consolas, monospace";
const outline = "#1c2531";

function SpliceMark() {
  return (
    <g fill="#8ed4c4">
      <path d="M1 1h20l-6 6H7v3H1Z M22 10v10H2l6-6h8v-4Z" />
    </g>
  );
}
function SourceSlug() {
  return (
    <g transform="translate(30 48)">
      <path
        d="M0 0h121l-5 31H0Z"
        fill="#202c36"
        stroke="#8ea39c"
        strokeWidth="1"
      />
      <g transform="translate(5 5)">
        <SpliceMark />
      </g>
      <path d="M33 5v20" stroke="#657775" />
      <text
        x="42"
        y="22"
        fontFamily={letters}
        fontSize="20"
        fontWeight="700"
        fill={cream}
      >
        CaseOh
      </text>
    </g>
  );
}
function Caption({
  lines,
  accent = 1,
  y = 747,
}: {
  lines: string[];
  accent?: number;
  y?: number;
}) {
  return (
    <g
      fontFamily={letters}
      fontWeight="700"
      fontSize="39"
      letterSpacing="-.8"
      strokeLinejoin="round"
    >
      {lines.map((line, i) => (
        <g key={line} transform={`translate(40 ${y + i * 44})`}>
          <text
            y="2.7"
            fill="#17212a"
            stroke="#17212a"
            strokeWidth="7"
            paintOrder="stroke"
          >
            {line}
          </text>
          <text
            fill={i === accent ? "#ffd492" : cream}
            stroke="#202731"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            {line}
          </text>
        </g>
      ))}
    </g>
  );
}
function NearMonitor() {
  return (
    <g>
      <path
        d="M-15 336l73 41 7 207 -80-30Z"
        fill="#202c39"
        stroke="#192332"
        strokeWidth="4"
      />
      <path
        d="M53 370l8 3 8 211 -9 2Z"
        fill="#7ec7c0"
        stroke="#273d48"
        strokeWidth="2"
      />
      <path d="M60 376l5 201" stroke="#c5f3dc" strokeWidth="1.8" />
      <path d="M-12 359l48 26 4 99 -52-22Z" fill="#344351" />
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${389 + i * 8}l25 11`}
          stroke="#25313f"
          strokeWidth="2.4"
        />
      ))}
      <path
        d="M21 571v53L0 637v6l72-8 4-6-35-7-3-47Z"
        fill="#364452"
        stroke={outline}
        strokeWidth="2.5"
      />
    </g>
  );
}
function Mouse({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-9)`}>
      <ellipse cx="1" cy="4" rx="18" ry="5" fill="#302e38" opacity=".6" />
      <path
        d="M-16 1q2 -13 14 -13q12 -1 17 9q3 7 -8 9q-17 4 -23 -5Z"
        fill="#657178"
        stroke={outline}
        strokeWidth="2"
      />
      <path d="M-1 -12l-1 9" stroke={outline} strokeWidth="1.4" />
      <rect x="-3" y="-10" width="3.4" height="5.5" rx="1.5" fill="#9cc5b6" />
    </g>
  );
}
function Hook({
  actingFrame,
  cameraTransform,
}: {
  actingFrame?: number;
  cameraTransform?: string;
}) {
  return (
    <>
      <g
        transform={`${cameraTransform ?? ""} translate(270 465) scale(1.07) rotate(-2.7) translate(-270 -465)`}
      >
        <StreamRoom />
        <Chair x={337} y={368} s={2.42} />
        <PlayerFigure
          who="caseoh"
          beat="question"
          x={310}
          y={666}
          size={2.27}
          actingFrame={actingFrame}
        />
        <Desk />
        <NearMonitor />
        <ConsoleKeys x={122} y={641} s={0.96} />
        <Mouse x={397} y={645} />
        <path
          d="M-14 691l77 -12q9 -1 13 5l4 9-86 15Z"
          fill="#47575d"
          stroke={outline}
          strokeWidth="2"
        />
        <ForegroundRail />
      </g>
      <SourceSlug />
      <Caption lines={["What even is a", "one-by-one LEGO piece?"]} />
    </>
  );
}

function ReplayConsole() {
  return (
    <g>
      <ellipse
        cx="241"
        cy="671"
        rx="226"
        ry="31"
        fill="#292e37"
        opacity=".55"
      />
      <path
        d="M90 527L427 505Q434 504 439 517L480 646Q482 653 476 662L458 677 50 713 32 698Z"
        fill="#23323b"
        stroke={outline}
        strokeWidth="3.3"
      />
      <path
        d="M89 520L425 497Q433 497 436 504L473 639Q476 647 467 649L43 689Q31 690 34 678L79 529Q83 521 89 520Z"
        fill="url(#deck)"
        stroke={outline}
        strokeWidth="3"
      />
      <path d="M96 526l319-21" stroke="#97a99d" strokeWidth="2.4" />
      <path
        d="M86 546l283-19 18 113-329 29Z"
        fill="#101e2b"
        stroke="#799998"
        strokeWidth="1.7"
      />
      <path d="M91 550l273-18 17 101-315 28Z" fill="url(#screen)" />
      <g transform="translate(100 568) rotate(-4.15)">
        <g fill="#8dd6c5">
          <path d="M0 -4l8 -5v10Z M8 -4l8 -5v10Z" />
        </g>
        <text
          x="23"
          y="0"
          fontFamily={mono}
          fontSize="13"
          fontWeight="700"
          fill="#a9e2cb"
        >
          REPLAY
        </text>
        <text
          x="188"
          y="0"
          fontFamily={mono}
          fontSize="15"
          fontWeight="700"
          fill="#bce9d7"
        >
          13:31
        </text>
        <path d="M0 7h251" stroke="#6a928c" strokeWidth="1" />
        <text
          x="-2"
          y="35"
          fontFamily={letters}
          fontWeight="700"
          fontSize="25"
          fill="#fff2d8"
        >
          Bro’s built like a
        </text>
        <text
          x="-3"
          y="62"
          fontFamily={letters}
          fontWeight="700"
          fontSize="26"
          fill="#ffd39a"
        >
          1×1 LEGO piece.
        </text>
        <path d="M-5 76h247" stroke="#4c706f" strokeWidth="2" />
        <path d="M4 76h62" stroke="#a3dece" strokeWidth="2" />
        <path d="M65 71l5 0-2.5 4Z" fill="#ffa176" />
      </g>
      <g transform="translate(409 568) rotate(-6)">
        <ellipse cy="4" rx="23" ry="18" fill="#142330" />
        <ellipse
          rx="22"
          ry="16"
          fill="#697f80"
          stroke="#182833"
          strokeWidth="2"
        />
        <ellipse
          cy="-2"
          rx="16"
          ry="11"
          fill="#39505a"
          stroke="#b5c2ac"
          strokeWidth="1"
        />
        <ellipse cx="-5" cy="-7" rx="3.5" ry="2.4" fill="#ffbc7c" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={390 + i * 18}
          y={604 - i * 1.5}
          width="12"
          height="8"
          rx="2"
          fill={i === 1 ? "#dc9069" : "#849b93"}
          stroke={outline}
          strokeWidth="1.3"
        />
      ))}
      <path d="M51 693l407-38" fill="none" stroke="#668180" strokeWidth="1.4" />
    </g>
  );
}
function TurningPoint() {
  return (
    <>
      <EditRoom />
      <Chair x={99} y={401} s={1.23} />
      <Chair x={432} y={415} s={1.27} />
      <PlayerFigure
        who="instigator"
        beat="asking"
        x={120}
        y={548}
        size={1.28}
      />
      <PlayerFigure who="observer" beat="rewind" x={416} y={572} size={1.28} />
      <Desk edit />
      <ReplayConsole />
      <PlayerFigure
        who="observer"
        beat="rewind"
        x={416}
        y={572}
        size={1.28}
        nearArmOnly
      />
      <ForegroundRail />
      <Caption lines={["One second back."]} y={759} accent={-1} />
    </>
  );
}

function Brick({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinejoin="round">
      <ellipse cx="2" cy="32" rx="40" ry="7" fill="#abae9f" opacity=".58" />
      <path
        d="M-34 -11L-2 -22 35 -12 3 1Z"
        fill="#b4b6ac"
        stroke="#51585d"
        strokeWidth="1.4"
      />
      <path
        d="M-34 -11L3 1 3 33 -33 21Z"
        fill="#8c9392"
        stroke="#51585d"
        strokeWidth="1.4"
      />
      <path
        d="M3 1l32-13 -1 33-31 12Z"
        fill="#657478"
        stroke="#51585d"
        strokeWidth="1.4"
      />
      <path
        d="M-14 -25Q0 -32 16 -25V-14C14 -8 -9 -7 -14 -14Z"
        fill="#8e9796"
        stroke="#5f6869"
        strokeWidth="1.2"
      />
      <ellipse
        cx="1"
        cy="-25"
        rx="15"
        ry="5.7"
        fill="#c1c3b8"
        stroke="#687172"
        strokeWidth="1.2"
      />
      <path
        d="M-12 -25q10-5 21-2M-31 -10l32 10v30"
        fill="none"
        stroke="#d4d2bf"
        strokeWidth="1.2"
      />
    </g>
  );
}
function LookupMonitor() {
  return (
    <g transform="translate(14 326) skewY(-5)">
      <path
        d="M102 175h38l6 79 42 8v7H66v-7l32-12Z"
        fill="#45515a"
        stroke={outline}
        strokeWidth="2.7"
      />
      <rect
        x="4"
        y="3"
        width="244"
        height="192"
        rx="11"
        fill="#293642"
        stroke={outline}
        strokeWidth="4"
      />
      <rect
        width="244"
        height="189"
        rx="10"
        fill="#50616b"
        stroke={outline}
        strokeWidth="3"
      />
      <rect
        x="8"
        y="9"
        width="228"
        height="163"
        rx="4"
        fill="#20303c"
        stroke="#132230"
        strokeWidth="2"
      />
      <rect x="14" y="17" width="214" height="24" rx="6" fill="#364955" />
      <circle
        cx="26"
        cy="28"
        r="4"
        fill="none"
        stroke="#c0ccbf"
        strokeWidth="1.6"
      />
      <path d="M29 31l4 4" stroke="#c0ccbf" strokeWidth="1.6" />
      <text
        x="40"
        y="33"
        fontFamily={letters}
        fontSize="15"
        fontWeight="600"
        fill="#d7dfd0"
      >
        1×1 LEGO piece
      </text>
      <rect x="61" y="48" width="166" height="116" rx="4" fill="#e6e3ce" />
      <Brick x={144} y={102} size={1.43} />
      {["#cb725d", "#87989a", "#6b9dab"].map((color, i) => (
        <g key={color} transform={`translate(15 ${48 + i * 40})`}>
          <rect
            width="40"
            height="35"
            rx="3"
            stroke={i === 1 ? "#f9c37f" : "#607479"}
            strokeWidth={i === 1 ? 2.5 : 1}
            fill="#c6cbbe"
          />
          <g transform="translate(20 18) scale(.36)">
            <path
              d="M-31 -12l30-10 32 10-1 29L0 30l-30-12Z"
              fill={color}
              stroke="#556468"
              strokeWidth="2"
            />
            <ellipse cy="-21" rx="13" ry="4.2" fill={color} />
            <path d="M-13 -20v8q11 5 26 0v-8" fill={color} />
            <path d="M0 0l31-12-1 29L0 30Z" fill="#243746" opacity=".19" />
          </g>
        </g>
      ))}
      <path d="M14 179h38" stroke="#849699" strokeWidth="2.1" />
      <circle cx="226" cy="179" r="2" fill="#b2e2bd" />
    </g>
  );
}
function Payoff() {
  return (
    <>
      <StreamRoom wide />
      <Chair x={425} y={429} s={1.6} />
      <PlayerFigure who="caseoh" beat="goodnight" x={382} y={638} size={1.64} />
      <Desk />
      <ellipse cx="146" cy="636" rx="75" ry="9" fill="#41383a" opacity=".58" />
      <g transform="translate(0 58)">
        <LookupMonitor />
      </g>
      <ConsoleKeys x={120} y={637} s={0.85} />
      <Mouse x={303} y={641} />
      <ForegroundRail />
      <Caption lines={["Yep, you’re banned.", "Have a good night."]} />
    </>
  );
}

function IntroCanvas({ children }: React.PropsWithChildren) {
  return (
    <AbsoluteFill style={{ backgroundColor: "#25343b" }}>
      <svg
        viewBox="0 0 540 960"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <LightAndTexture />
        {children}
        <Finish />
      </svg>
    </AbsoluteFill>
  );
}

// Indices select independent stills. They carry no proposed cut timing.
export function IntroFrameReview() {
  const frame = useCurrentFrame();
  return (
    <IntroCanvas>
      {frame === 0 ? <Hook /> : frame === 1 ? <TurningPoint /> : <Payoff />}
    </IntroCanvas>
  );
}

export function CaseOhHookCameraReview({ pushIn }: { pushIn: boolean }) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [13, 43], [1, 1.07], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cameraTransform =
    pushIn && scale > 1
      ? `translate(118 500) scale(${scale}) translate(-118 -500)`
      : undefined;
  return (
    <IntroCanvas>
      <Hook actingFrame={frame} cameraTransform={cameraTransform} />
    </IntroCanvas>
  );
}
