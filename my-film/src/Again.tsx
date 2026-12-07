import {
  AbsoluteFill,
  Easing,
  Html5Audio,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import cues from "./again-cues.json";

const amber = "#f4b85a";
const violet = "#be87ff";
const floor = 422;
const barX = 531;
const barRest = 401;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.32, 0, 0.24, 1);

const pulse = (frame: number, start: number, end: number, edge = 8) =>
  interpolate(
    frame,
    [start, start + edge, end - edge, end],
    [0, 1, 1, 0],
    clamp,
  );

const dust = Array.from({ length: 31 }, (_, i) => ({
  x: 269 + ((i * 137) % 435),
  y: 114 + ((i * 59) % 296),
  size: 0.45 + (i % 4) * 0.22,
}));

const Garage = ({ frame }: { frame: number }) => (
  <>
    <rect width="960" height="540" fill="#0b0c12" />
    <rect width="960" height="540" fill="url(#roomLight)" />
    <path d="M0 420H960V540H0Z" fill="#0c0d13" />
    <ellipse cx="485" cy="425" rx="285" ry="66" fill="url(#floorLight)" />
    <path
      d="M0 105L960 104M0 129L177 128L181 421M790 103L786 421M820 105L817 420M0 421L191 422L393 421L554 422L763 421H960"
      fill="none"
      stroke="#5e5a63"
      strokeOpacity=".55"
      strokeWidth="1.2"
    />
    <path
      d="M0 476L180 474L226 478M722 477L785 474L960 475M102 410H176M806 413H882"
      fill="none"
      stroke="#302e38"
      strokeWidth="1"
    />
    <path
      d="M214 421L217 177L231 175L234 421M228 205L307 207L308 213L233 216M228 282L303 284L303 289L231 290"
      fill="#12131b"
      stroke="#3a3741"
      strokeWidth="1.2"
    />
    <path d="M449 105L449 76M520 105L520 77" stroke="#484550" strokeWidth="2" />
    <path
      d="M426 115Q438 103 447 103L525 104Q535 105 543 116L545 122L425 122Z"
      fill="#27232a"
      stroke="#706367"
      strokeWidth="1.4"
    />
    <path d="M431 121Q480 119 538 121" stroke="#fff3cb" strokeWidth="3.3" />
    <ellipse cx="485" cy="126" rx="167" ry="73" fill="url(#lampHalo)" />
    <path d="M429 121H542L740 421H235Z" fill="url(#beam)" />
    {dust.map((particle, i) => (
      <circle
        key={i}
        cx={particle.x + 7 * Math.sin(frame / 58 + i)}
        cy={particle.y - 0.045 * frame}
        r={particle.size}
        fill="#f4d6a7"
        opacity={0.055 + 0.13 * (0.5 + 0.5 * Math.sin(frame / 27 + i))}
      />
    ))}
  </>
);

type FigureProps = {
  x: number;
  scale?: number;
  crouch: number;
  effort: number;
  reach: number;
  handY: number;
  breath: number;
  wrapped?: boolean;
  shadow?: boolean;
};

const Figure = ({
  x,
  scale = 1,
  crouch,
  effort,
  reach,
  handY,
  breath,
  wrapped,
  shadow,
}: FigureProps) => {
  const hipX = -21 * crouch;
  const hipY = -77 + 29 * crouch;
  const shoulderX = 17 * crouch;
  const shoulderY = -132 + 47 * crouch + breath;
  const handX = 26 + reach * 55;
  const wristY = hipY + 17 + reach * (handY - hipY - 17);
  const headX = shoulderX + 14;
  const headY = shoulderY - 23;
  const browTilt = 1 + 8 * effort;
  const lines = [
    `M${hipX} ${hipY} Q${-10 + 27 * crouch} ${-37 + 6 * crouch} -20 -3 L-5 -3`,
    `M${hipX} ${hipY} Q${20 + 18 * crouch} -40 21 -3 L36 -3`,
    `M${hipX} ${hipY} Q${hipX - 6} ${hipY - 23} ${shoulderX} ${shoulderY}`,
    `M${shoulderX} ${shoulderY + 9} Q${handX - 33} ${wristY + 6} ${handX - 9} ${wristY + 2}`,
    `M${shoulderX + 6} ${shoulderY + 4} Q${handX - 13} ${(shoulderY + wristY) / 2 + 10} ${handX} ${wristY}`,
  ];
  return (
    <g transform={`translate(${x} ${floor}) scale(${scale})`}>
      {shadow ? (
        <>
          <g opacity=".42" filter="url(#shadowGlow)">
            {lines.map((line) => (
              <path key={line} d={line} stroke={violet} strokeWidth="14" />
            ))}
            <circle
              cx={headX}
              cy={headY}
              r="37"
              fill="none"
              stroke={violet}
              strokeWidth="4"
            />
          </g>
          {lines.map((line) => (
            <path
              key={line}
              d={line}
              stroke={violet}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
          ))}
          {lines.map((line) => (
            <path
              key={line}
              d={line}
              stroke="#000"
              strokeWidth="7.8"
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <circle
            cx={headX}
            cy={headY}
            r="35"
            fill="#000"
            stroke={violet}
            strokeWidth="1.55"
          />
          <path
            d={`M${headX + 4} ${headY - 3}l10 2l-9 1z m16 0l9 -2l-1 3z`}
            fill={violet}
          />
        </>
      ) : (
        <>
          <g fill="none" stroke={amber} strokeWidth="6.5" strokeLinecap="round">
            {lines.map((line, i) => (
              <path
                key={line}
                d={line}
                opacity={i === 0 || i === 3 ? 0.7 : 1}
              />
            ))}
          </g>
          {wrapped && (
            <rect
              x={handX - 9}
              y={wristY - 5}
              width="13"
              height="10"
              rx="3"
              fill="#e8dfce"
              stroke="#75684f"
            />
          )}
          <g
            transform={`translate(${headX} ${headY}) rotate(${15 * crouch - 5 * effort}) scale(${1 + 0.045 * effort} ${1 - 0.07 * effort})`}
          >
            <circle
              r="35"
              fill="url(#amberHead)"
              stroke="#ffcd81"
              strokeWidth="1.1"
            />
            <circle cx="7" cy="2" r="2.4" fill="#241613" />
            <circle cx="22" cy="2" r="2.4" fill="#241613" />
            <g
              fill="none"
              stroke="#241613"
              strokeWidth="2.1"
              strokeLinecap="round"
            >
              <path
                d={`M2 ${-10 - browTilt * 0.75}L11 -8M18 -8L26 ${-10 - browTilt * 0.55}`}
              />
              <path d={`M11 15Q17 ${18 - 7 * effort} 23 14`} />
            </g>
          </g>
        </>
      )}
    </g>
  );
};

const Weights = ({ y }: { y: number }) => (
  <g transform={`translate(${barX} ${y})`}>
    <path
      d="M-66 1L65 0"
      stroke="#88838a"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {[-46, 46].map((x) => (
      <g key={x} transform={`translate(${x})`}>
        <path
          d="M-12 -16L-6 -21L8 -20L14 -14L13 16L7 21L-7 20L-13 13Z"
          fill="url(#steel)"
          stroke="#77727c"
          strokeWidth="1.15"
        />
        <path
          d="M-7 -14L-6 13M7 -15L8 13"
          stroke="#89838d"
          strokeOpacity=".55"
        />
      </g>
    ))}
    <path d="M-13 -2L14 -2" stroke="#c0a8a3" strokeWidth="1.1" opacity=".65" />
  </g>
);

const Training = ({ frame }: { frame: number }) => {
  const secondDay = frame >= cues.returnToFloor;
  const pickup = secondDay ? cues.retry : cues.grip;
  const barY = secondDay
    ? interpolate(
        frame,
        [pickup + 7, cues.rep, cues.rep + 7, cues.setDown],
        [barRest, 338, 338, barRest],
        { ...clamp, easing: ease },
      )
    : interpolate(
        frame,
        [
          cues.strain,
          cues.drop - 12,
          cues.drop - 6,
          cues.drop,
          cues.drop + 3,
          cues.drop + 7,
        ],
        [barRest, 366, 368, barRest, 395, barRest],
        clamp,
      );
  const effort = secondDay
    ? pulse(frame, pickup + 4, cues.rep + 9, 12)
    : pulse(frame, cues.strain - 10, cues.drop + 13, 15);
  const reach = interpolate(
    frame,
    [
      pickup - 15,
      pickup,
      secondDay ? cues.setDown : cues.drop,
      secondDay ? cues.setDown + 8 : cues.drop + 10,
    ],
    [0, 1, 1, 0.27],
    { ...clamp, easing: ease },
  );
  const crouch =
    0.08 +
    reach * (0.85 - 0.012 * (barRest - barY)) +
    (secondDay ? 0 : 0.32 * pulse(frame, cues.drop, cues.wrap + 8, 9));
  const recoil = pulse(frame, cues.drop - 1, cues.drop + 11, 2);
  const shadowPresence = secondDay
    ? interpolate(
        frame,
        [cues.returnToFloor, cues.rep - 4, cues.rep + 13],
        [0.9, 0.66, 0],
        clamp,
      )
    : interpolate(frame, [cues.shadow - 5, cues.shadow + 9], [0, 1], clamp);
  const zoom = interpolate(frame, [cues.drop + 7, cues.wrap], [1, 1.09], {
    ...clamp,
    easing: ease,
  });
  const narration = secondDay
    ? pulse(frame, cues.returnToFloor, cues.rep + 14)
    : pulse(frame, 1, cues.strain + 15, 11);

  return (
    <>
      <g transform={`translate(480 356) scale(${zoom}) translate(-480 -356)`}>
        <Garage frame={frame} />
        <ellipse
          cx="454"
          cy="423"
          rx="77"
          ry="11"
          fill="#050509"
          opacity=".86"
        />
        <ellipse
          cx={barX}
          cy="422"
          rx="66"
          ry={6 + (barRest - barY) * 0.05}
          fill="#08080d"
          opacity=".69"
        />
        <g opacity={shadowPresence}>
          <Figure
            x={660}
            scale={1.12 + shadowPresence * 0.35}
            crouch={0.02}
            effort={0.3}
            reach={0.06}
            handY={-40}
            breath={2 * Math.sin(frame / 12)}
            shadow
          />
        </g>
        <Weights y={barY} />
        <Figure
          x={450}
          crouch={crouch}
          effort={effort}
          reach={reach}
          handY={barY - floor}
          breath={Math.sin(frame / 9) * (1 + effort * 2) + 7 * recoil}
          wrapped={secondDay}
        />
        <g
          opacity={recoil * 0.85}
          stroke="#ffe0ac"
          strokeWidth="1.75"
          strokeLinecap="round"
        >
          <path d="M453 395L437 383M478 414L462 418M587 411L607 416M589 394L608 381M518 425L510 436M555 425L561 436" />
        </g>
      </g>
      <rect width="960" height="540" fill="#fff0d0" opacity={recoil * 0.12} />
      <Interactive.Text
        name="Day counter"
        x="43"
        y="59"
        fontSize="17"
        letterSpacing="3"
        fontWeight="bold"
        fill="#e8ded8"
      >
        {secondDay ? "DAY 02" : "DAY 01"}
      </Interactive.Text>
      <Interactive.Text
        name="Narrator"
        x="480"
        y="60"
        textAnchor="middle"
        fontSize="21"
        fill="#fff"
        opacity={narration}
      >
        {secondDay ? "He came back anyway." : "The weight never changed."}
      </Interactive.Text>
      {!secondDay && (
        <Interactive.Text
          name="Shadow dialogue"
          x="728"
          y="245"
          fill={violet}
          fontSize="28"
          fontWeight="bold"
          opacity={pulse(frame, cues.shadow + 3, cues.wrap + 4, 7)}
        >
          Stay down.
        </Interactive.Text>
      )}
      {secondDay && frame >= cues.rep && (
        <g
          opacity={interpolate(
            frame,
            [cues.setDown, cues.title],
            [1, 0],
            clamp,
          )}
        >
          <text
            x="600"
            y={interpolate(frame, [cues.rep, cues.rep + 11], [276, 243], {
              ...clamp,
              easing: ease,
            })}
            fill="#ffe1a3"
            fontSize="36"
            fontWeight="bold"
          >
            +1 REP
          </text>
        </g>
      )}
    </>
  );
};

const WrapCloseUp = ({ frame }: { frame: number }) => {
  const wrap = interpolate(frame, [cues.wrap + 4, cues.wrap + 19], [0, 1], {
    ...clamp,
    easing: ease,
  });
  return (
    <>
      <rect width="960" height="540" fill="#0b0c12" />
      <rect width="960" height="540" fill="url(#roomLight)" />
      <path
        d="M176 397Q419 392 756 399"
        fill="none"
        stroke="#5e5a63"
        strokeWidth="1.3"
      />
      <path
        d="M258 371Q350 339 427 293L630 196"
        fill="none"
        stroke={amber}
        strokeWidth="41"
        strokeLinecap="round"
      />
      <path
        d="M266 357Q363 328 421 293L636 184"
        fill="none"
        stroke="#ffce83"
        strokeWidth="2"
        opacity=".65"
      />
      <g transform={`translate(545 237) rotate(${-24 + 3 * (1 - wrap)})`}>
        <path
          d="M-47 -21Q-5 -24 38 -21L42 22Q3 26 -45 21Z"
          fill="#ddd2bc"
          stroke="#898082"
          strokeWidth="1.5"
        />
        <path
          d="M-30 -17L-29 18M-16 -18L-14 19M-2 -18L0 19M14 -17L16 19M28 -16L30 17"
          fill="none"
          stroke="#9f9387"
          opacity=".85"
        />
        {wrap < 1 && (
          <path
            d={`M32 -10Q${79 - 44 * wrap} ${-93 + 71 * wrap} ${152 - 112 * wrap} ${-80 + 75 * wrap}`}
            fill="none"
            stroke="#e9dfce"
            strokeWidth="12"
            strokeLinecap="round"
          />
        )}
      </g>
      <Interactive.Text
        name="Day counter"
        x="43"
        y="59"
        fontSize="17"
        letterSpacing="3"
        fontWeight="bold"
        fill="#e8ded8"
      >
        DAY 02
      </Interactive.Text>
    </>
  );
};

const EndCard = ({ frame }: { frame: number }) => (
  <g opacity={interpolate(frame, [cues.fadeOut, 299], [1, 0], clamp)}>
    <Interactive.Text
      name="Film title"
      x="480"
      y="242"
      textAnchor="middle"
      fontSize="112"
      fontWeight="bold"
      letterSpacing="13"
      fill="#fff"
    >
      {"AGAIN".slice(
        0,
        cues.titleLetters.filter((letterFrame) => frame >= letterFrame).length,
      )}
    </Interactive.Text>
    <Interactive.Path
      name="Title underline"
      d="M292 272Q316 262 340 270T389 270T438 269T487 270T536 269T585 267T653 266"
      fill="none"
      stroke={violet}
      strokeWidth="3"
      strokeLinecap="round"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset={interpolate(
        frame,
        [cues.titleLetters[4], cues.titleLetters[4] + 8],
        [1, 0],
        clamp,
      )}
    />
    <Interactive.Text
      name="Closing line"
      x="480"
      y="337"
      fill="#fff"
      fontSize="29"
      textAnchor="middle"
      opacity={interpolate(
        frame,
        [cues.endLine, cues.endLine + 8],
        [0, 1],
        clamp,
      )}
    >
      One rep was enough.
    </Interactive.Text>
    <Interactive.Text
      name="Final accent line"
      x="480"
      y="380"
      fill={violet}
      fontSize="23"
      fontWeight="bold"
      textAnchor="middle"
      opacity={interpolate(
        frame,
        [cues.endAccent, cues.endAccent + 7],
        [0, 1],
        clamp,
      )}
    >
      For today.
    </Interactive.Text>
  </g>
);

const Picture = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 960 540" width="100%" height="100%">
      <defs>
        <radialGradient
          id="roomLight"
          cx=".505"
          cy=".33"
          r=".58"
          gradientTransform="translate(0 -.12) scale(1 1.37)"
        >
          <stop stopColor="#50404a" stopOpacity=".73" />
          <stop offset=".52" stopColor="#292535" stopOpacity=".52" />
          <stop offset="1" stopColor="#10101c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lampHalo">
          <stop stopColor="#ffda9b" stopOpacity=".44" />
          <stop offset="1" stopColor="#ddb18c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="floorLight">
          <stop stopColor="#6c5054" stopOpacity=".47" />
          <stop offset="1" stopColor="#352b35" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffca8b" stopOpacity=".16" />
          <stop offset="1" stopColor="#ffca8b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#47414b" />
          <stop offset="1" stopColor="#1b1a23" />
        </linearGradient>
        <linearGradient id="amberHead" x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor="#ffcc80" />
          <stop offset="1" stopColor={amber} />
        </linearGradient>
        <filter id="shadowGlow" x="-.7" y="-.7" width="2.4" height="2.4">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {frame < cues.wrap ||
      (frame >= cues.returnToFloor && frame < cues.title) ? (
        <Training frame={frame} />
      ) : frame < cues.returnToFloor ? (
        <WrapCloseUp frame={frame} />
      ) : (
        <EndCard frame={frame} />
      )}
      <rect width="960" height="20" fill="#000" />
      <rect y="520" width="960" height="20" fill="#000" />
    </svg>
  );
};

export const Again = () => (
  <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: "Comic Neue" }}>
    <style>{`
      @font-face {
        font-family: "Comic Neue";
        src: url("${staticFile("fonts/ComicNeue-Regular.ttf")}") format("truetype");
        font-weight: 400;
      }
      @font-face {
        font-family: "Comic Neue";
        src: url("${staticFile("fonts/ComicNeue-Bold.ttf")}") format("truetype");
        font-weight: 700;
      }
    `}</style>
    <Picture />
    <Html5Audio src={staticFile("again-sfx.wav")} />
  </AbsoluteFill>
);
