const edge = "#192432";

export function LightAndTexture() {
  return (
    <defs>
      <linearGradient id="copperBeard" x1="0" y1="0" x2=".9" y2=".8">
        <stop stopColor="#b06138" />
        <stop offset=".37" stopColor="#965037" />
        <stop offset=".8" stopColor="#703d32" />
        <stop offset="1" stopColor="#5e3533" />
      </linearGradient>
      <linearGradient id="castLight">
        <stop stopColor="#63c5d0" stopOpacity=".57" />
        <stop offset=".22" stopColor="#7fd9d3" stopOpacity=".19" />
        <stop offset=".50" stopColor="#fff1c9" stopOpacity="0" />
        <stop offset=".76" stopColor="#d78548" stopOpacity=".12" />
        <stop offset="1" stopColor="#ffd68a" stopOpacity=".58" />
      </linearGradient>
      <radialGradient id="falloff" cx=".53" cy=".46" r=".68">
        <stop offset=".44" stopColor="#152337" stopOpacity="0" />
        <stop offset="1" stopColor="#101e2f" stopOpacity=".41" />
      </radialGradient>
      <linearGradient id="wall" x2="1" y2=".7">
        <stop stopColor="#194355" />
        <stop offset=".47" stopColor="#35404c" />
        <stop offset="1" stopColor="#86594c" />
      </linearGradient>
      <linearGradient id="glass" x2=".85" y2="1">
        <stop stopColor="#31516b" />
        <stop offset=".56" stopColor="#60959a" />
        <stop offset="1" stopColor="#dcaa84" />
      </linearGradient>
      <linearGradient id="studioGlass" x2=".3" y2="1">
        <stop stopColor="#29414f" />
        <stop offset=".55" stopColor="#508079" />
        <stop offset="1" stopColor="#be9b6e" />
      </linearGradient>
      <linearGradient id="editWall" x2="1" y2="1">
        <stop stopColor="#3d4148" />
        <stop offset=".5" stopColor="#805b48" />
        <stop offset="1" stopColor="#bc8358" />
      </linearGradient>
      <linearGradient id="desk" x1="0" y1="0" x2=".7" y2="1">
        <stop stopColor="#a97452" />
        <stop offset=".43" stopColor="#795142" />
        <stop offset="1" stopColor="#3b3037" />
      </linearGradient>
      <linearGradient id="deck" x1="0" y1="0" x2=".85" y2="1">
        <stop stopColor="#49616b" />
        <stop offset=".42" stopColor="#334752" />
        <stop offset="1" stopColor="#1e2a37" />
      </linearGradient>
      <linearGradient id="screen" x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#294d53" />
        <stop offset="1" stopColor="#20313d" />
      </linearGradient>
      <linearGradient id="shade" x2="1" y2=".6">
        <stop stopColor="#314d55" />
        <stop offset=".55" stopColor="#65928a" />
        <stop offset="1" stopColor="#27424c" />
      </linearGradient>
      <linearGradient id="bottom" x1="0" y1="0" x2=".08" y2="1">
        <stop stopColor="#29333d" />
        <stop offset=".55" stopColor="#1c2733" />
        <stop offset="1" stopColor="#19232e" />
      </linearGradient>
      <linearGradient id="beam" x1=".7" y1="0" x2=".3" y2="1">
        <stop stopColor="#ffd890" stopOpacity=".48" />
        <stop offset="1" stopColor="#ffbe7b" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="amber">
        <stop stopColor="#ffd595" stopOpacity=".79" />
        <stop offset=".47" stopColor="#ffc27d" stopOpacity=".38" />
        <stop offset="1" stopColor="#ffb272" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="spill">
        <stop stopColor="#98e6db" stopOpacity=".6" />
        <stop offset="1" stopColor="#4fd0d0" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="patina" x1="0" y1=".5" x2="1" y2=".6">
        <stop stopColor="#66d6d4" stopOpacity=".16" />
        <stop offset=".49" stopColor="#d6bd94" stopOpacity="0" />
        <stop offset="1" stopColor="#ffc88a" stopOpacity=".13" />
      </linearGradient>
      <pattern
        id="halfTone"
        width="3.6"
        height="3.6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-21)"
      >
        <circle cx="1.8" cy="1.8" r=".67" fill="#252b34" />
      </pattern>
      <pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 4l5-3" stroke="#131e2d" strokeWidth=".7" />
      </pattern>
      <filter id="printGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency=".72"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
    </defs>
  );
}
function Window({ studio = false }: { studio?: boolean }) {
  return (
    <g
      transform={
        studio ? "translate(27 84) skewY(-3)" : "translate(-75 109) skewY(-8)"
      }
    >
      <rect
        x="-8"
        y="-8"
        width="274"
        height="285"
        fill="#263241"
        stroke="#192531"
        strokeWidth="5"
      />
      <rect
        width="256"
        height="263"
        fill={studio ? "url(#studioGlass)" : "url(#glass)"}
      />
      <path
        d="M0 172l21-3 0-20 21 0 0 12 24 0 0-57 19 0 0 20 14 0 0 29 28 0 0-47 23 0 0 30 13 0 0-16 14 0 0 27 23 0 0-60 29 0 0 25 27 0V265H0Z"
        fill="#466979"
        opacity=".62"
      />
      <path
        d="M0 186h31v-11h20v26h38v-41h40v27h35v-20h24v22h27v-31h41v106H0Z"
        fill="#385567"
      />
      {[20, 67, 102, 113, 146, 180, 231].map((x, i) => (
        <g key={x} fill={i % 2 ? "#d9b280" : "#8aafa3"} opacity=".72">
          <rect x={x} y={191 + (i % 3) * 11} width="4" height="6" />
          <rect x={x + 7} y={191 + (i % 3) * 11} width="4" height="6" />
        </g>
      ))}
      <path
        d="M0 56L52 0h31L0 93ZM0 116L105 0h8L0 131ZM111 263L256 102v29L137 263Z"
        fill="#c5e8d3"
        opacity=".14"
      />
      <path
        d="M82 0v265m89-265v265M0 135h256"
        stroke="#253c49"
        strokeWidth="6"
      />
      <path
        d="M87 0v263m89-263v263M0 140h256"
        stroke="#9baf9e"
        strokeWidth="1.3"
        opacity=".7"
      />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M-3 ${i * 12}l264 1 -3 7 -260 -2Z`}
          fill="#3e505c"
          stroke="#2b3947"
          strokeWidth="1"
        />
      ))}
      <path d="M246 18v74m3-72v77" stroke="#d7c6a4" strokeWidth="1.3" />
      <rect x="245" y="90" width="5" height="12" rx="2" fill="#443e43" />
      <path
        d="M-12 266h283l-3 12h-283Z"
        fill="#536068"
        stroke="#263443"
        strokeWidth="3"
      />
    </g>
  );
}
function Pendant({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="30" rx="143" ry="119" fill="url(#amber)" />
      <path
        d="M-37 15L-137 240 157 240 38 15Z"
        fill="url(#beam)"
        opacity=".48"
      />
      <path d="M1 -230V-32" stroke="#202831" strokeWidth="3.5" />
      <rect
        x="-9"
        y="-34"
        width="18"
        height="17"
        rx="4"
        fill="#475056"
        stroke="#262d35"
        strokeWidth="2"
      />
      <path
        d="M-44 10Q-31 -16 -13 -20Q-7 -25 7 -23Q31 -18 45 10L48 14Q18 23 -46 16Z"
        fill="url(#shade)"
        stroke="#232e35"
        strokeWidth="3"
      />
      <ellipse
        cy="14"
        rx="45"
        ry="6.6"
        fill="#edb679"
        stroke="#6c5145"
        strokeWidth="1.5"
      />
      <ellipse cy="15" rx="25" ry="3.3" fill="#fff0be" />
      <path
        d="M-31 3q12 -17 23-18"
        stroke="#a8b2a0"
        strokeWidth="2.6"
        fill="none"
      />
    </g>
  );
}
function Print({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) skewY(4)`}>
      <rect
        x="4"
        y="6"
        width="78"
        height="103"
        rx="1"
        fill="#26303a"
        opacity=".48"
      />
      <rect
        width="78"
        height="103"
        fill="#3d3739"
        stroke="#25303c"
        strokeWidth="3"
      />
      <rect x="4" y="4" width="70" height="95" fill="#b3a387" />
      <rect x="10" y="11" width="58" height="77" fill="#3b6069" />
      <circle cx="46" cy="31" r="13" fill="#dba575" />
      <path d="M10 70l26-31 13 23 10-12 9 10v28H10Z" fill="#344351" />
      <path d="M10 81l28-17 14 9 16-4v19H10Z" fill="#a47559" />
    </g>
  );
}
export function StreamRoom({ wide = false }: { wide?: boolean }) {
  return (
    <g>
      <rect width="540" height="960" fill="url(#wall)" />
      <path d="M0 0H540V64L216 113 0 79Z" fill="#28323e" />
      <path d="M0 76L216 107 540 60v9l-324 51L0 86Z" fill="#26303c" />
      <path d="M217 116v510" stroke="#273749" strokeWidth="3" opacity=".7" />
      <path d="M0 87l214 32v484L0 649Z" fill="#294957" opacity=".72" />
      <Window />
      <g opacity=".52">
        <Print x={wide ? 251 : 255} y={wide ? 153 : 150} s={0.84} />
      </g>
      <path d="M415 115l65-10v176l-65 13Z" fill="#513f40" opacity=".65" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${419 + i * 8} ${116 - i}v171`}
          stroke="#825d4d"
          strokeWidth="3"
          opacity=".54"
        />
      ))}
      <Pendant
        x={wide ? 444 : 491}
        y={wide ? 108 : 122}
        scale={wide ? 0.77 : 0.93}
      />
      <path d="M230 419l310-34v18l-310 32Z" fill="#3d373a" />
      <path d="M230 418l310-34v5l-310 35Z" fill="#a27b5c" />
      <g transform="translate(443 377) rotate(-4)" opacity=".87">
        <path
          d="M0 0h36l-5 21H5Z"
          fill="#b57f5d"
          stroke="#5d4842"
          strokeWidth="2"
        />
        <path
          d="M18 2Q1 -11 3 -26Q15 -21 18 -4Q17 -27 25 -42Q32 -20 21 -4Q35 -23 43 -22Q39 -5 23 3Z"
          fill="#4d6556"
        />
      </g>
      <path d="M0 476Q65 448 167 445L164 456Q62 461 0 492Z" fill="#223440" />
      <path
        d="M0 419l195-22 -2 115 -193 68Z"
        fill="url(#halfTone)"
        opacity=".26"
      />
      <path d="M0 578l540-92v119L0 725Z" fill="#36414b" opacity=".65" />
      <ellipse
        cx="32"
        cy="498"
        rx="250"
        ry="175"
        fill="url(#spill)"
        opacity=".54"
      />
    </g>
  );
}
export function Chair({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-45 -15Q-45 -33 -28 -39Q0 -47 30 -39Q46 -37 49 -19L59 92Q49 118 0 120Q-49 118 -56 96Z"
        fill="#242c39"
        stroke="#232431"
        strokeWidth="4"
      />
      <path
        d="M-36 -12Q-35 -28 -23 -29Q1 -35 23 -30Q37 -29 39 -11L48 83Q29 104 -1 104Q-29 105 -46 88Z"
        fill="#3f4a58"
        stroke="#627179"
        strokeWidth="2"
      />
      <path
        d="M-42 7Q-39 -28 -25 -31"
        fill="none"
        stroke="#7caba5"
        strokeWidth="2.7"
      />
    </g>
  );
}
function Shelves() {
  return (
    <g transform="translate(350 166) skewY(6)">
      <rect
        width="205"
        height="262"
        fill="#39393c"
        stroke="#463b3b"
        strokeWidth="6"
      />
      {[15, 89, 167].map((y, row) => (
        <g key={y} transform={`translate(8 ${y})`}>
          {Array.from({ length: 10 }, (_, i) => {
            const h = 31 + ((i * 13 + row * 7) % 24),
              w = 9 + (i % 3) * 2;
            return (
              <g
                key={i}
                transform={`translate(${i * 17} ${60 - h}) rotate(${i === 4 ? -8 : 0})`}
              >
                <rect
                  width={w}
                  height={h}
                  rx="1.2"
                  fill={["#8a7158", "#4d6665", "#a38b6c", "#6f5149"][i % 4]}
                  stroke="#3e3c3e"
                  strokeWidth="1.4"
                />
                <path
                  d={`M2 7h${w - 4}M3 ${h - 6}h${w - 6}`}
                  stroke="#b4a18a"
                  strokeWidth="2.2"
                />
              </g>
            );
          })}
          <path
            d="M-10 60h211v8H-10Z"
            fill="#725749"
            stroke="#433c3f"
            strokeWidth="2"
          />
        </g>
      ))}
    </g>
  );
}
export function EditRoom() {
  return (
    <g>
      <rect width="540" height="960" fill="url(#editWall)" />
      <path d="M0 0h540v51L322 91 0 58Z" fill="#3d3b40" />
      <path d="M0 54l323 34 217-43v11l-218 45L0 65Z" fill="#33373c" />
      <path d="M322 94v530l218 53V53Z" fill="#695348" />
      <Window studio />
      <g transform="translate(43 167) rotate(-3)">
        <path d="M0 -27h212v58H0Z" fill="#304a50" fillOpacity=".84" />
        <text
          y="2"
          x="7"
          fontFamily="Impact, sans-serif"
          fontSize="29.5"
          textLength="195"
          lengthAdjust="spacingAndGlyphs"
          fill="#f7daa1"
        >
          STICKSTREAMERS
        </text>
        <text
          y="20"
          x="9"
          fontFamily="Consolas, monospace"
          fontWeight="bold"
          fontSize="10"
          letterSpacing="2.8"
          fill="#c4d0b3"
        >
          ANIMATION DEPT.
        </text>
      </g>
      <Shelves />
      <g transform="translate(280 229) rotate(-6)">
        <rect x="3" y="4" width="51" height="69" fill="#544b46" opacity=".65" />
        <rect width="51" height="69" fill="#c8af84" />
        <rect x="17" y="-3" width="16" height="6" rx="1" fill="#ac8560" />
        {[12, 34].map((x) => (
          <g
            key={x}
            transform={`translate(${x} 23) rotate(${x - 21})`}
            fill="none"
            stroke="#806d5e"
            strokeWidth="1.5"
          >
            <circle cy="-4" r="5" />
            <path d="M0 1v13m0-10l-6 5m6-5l5 2 3-4M0 14l-7 9m7-9l6 9" />
          </g>
        ))}
        <path d="M7 53h32m-32 6h21" stroke="#a49276" strokeWidth="2" />
      </g>
      <Pendant x={335} y={109} scale={0.95} />
      <path d="M0 418L298 390 540 440V550L0 570Z" fill="#6f5849" />
      <path d="M0 444l322-34 218 44v10l-218-42L0 455Z" fill="#453c3c" />
      <ellipse
        cx="285"
        cy="491"
        rx="225"
        ry="127"
        fill="url(#amber)"
        opacity=".45"
      />
    </g>
  );
}
export function Desk({ edit = false }: { edit?: boolean }) {
  const back = edit ? 526 : 630;
  return (
    <g transform={`translate(0 ${back})`}>
      <path
        d="M-24 12L320 -21 560 -7V360H-24Z"
        fill="url(#desk)"
        stroke={edge}
        strokeWidth="4"
      />
      {[22, 56, 107, 171].map((y, i) => (
        <g key={y} opacity=".45">
          <path
            d={`M-12 ${y + 23}L550 ${y - 24}`}
            stroke="#4c383b"
            strokeWidth={i === 2 ? 2.3 : 1.1}
          />
          <path
            d={`M${14 + i * 41} ${y + 17}q75 -11 189 -16m9-1l61-4`}
            stroke="#d3976a"
            fill="none"
            strokeWidth="1.2"
          />
        </g>
      ))}
      <path
        d={edit ? "M-20 238l580-45v263H-20Z" : "M-20 100l580-35v330H-20Z"}
        fill="url(#bottom)"
        stroke={edge}
        strokeWidth="3.4"
      />
      <path
        d={edit ? "M-20 238l580-45" : "M-20 100l580-35"}
        fill="none"
        stroke="#b48669"
        strokeWidth="3"
      />
      <path
        d={edit ? "M0 268l540 -43v11L0 282Z" : "M0 125l540-31v9L0 139Z"}
        fill="#53606a"
        opacity=".35"
      />
    </g>
  );
}
export function ConsoleKeys({
  x,
  y,
  s = 1,
}: {
  x: number;
  y: number;
  s?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) matrix(1 -.07 .5 .65 0 0)`}>
      <rect
        x="-4"
        y="1"
        width="157"
        height="61"
        rx="7"
        fill="#252b39"
        stroke={edge}
        strokeWidth="3"
      />
      <rect
        x="-4"
        y="-4"
        width="157"
        height="60"
        rx="6"
        fill="#5b6470"
        stroke={edge}
        strokeWidth="2"
      />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: r === 3 ? 6 : 11 }, (_, i) => (
          <rect
            key={r + "-" + i}
            x={3 + i * 13 + (r % 2) * 3}
            y={3 + r * 12}
            width={r === 3 && i === 5 ? 67 : 10.5}
            height="8"
            rx="1.7"
            fill={
              i === 10 && r === 1 ? "#d9875f" : r === 0 ? "#839397" : "#9daba4"
            }
            stroke="#36434e"
            strokeWidth="1.1"
          />
        )),
      )}
    </g>
  );
}
export function ForegroundRail() {
  return (
    <g>
      <path
        d="M-14 931Q99 867 209 900T415 895Q488 884 551 843"
        stroke="#101d29"
        fill="none"
        strokeWidth="8"
      />
      <path
        d="M-14 929Q99 865 209 898T415 893Q488 882 551 841"
        stroke="#53656b"
        fill="none"
        strokeWidth="1.5"
      />
      <path d="M0 945L540 905V960H0Z" fill="#16202b" />
      <path d="M0 947l540-40" stroke="#4e545a" strokeWidth="2" />
      <g transform="translate(-34 856) rotate(-6)">
        <path
          d="M0 4l72-6q6 1 7 8l3 34-82 7Z"
          fill="#263440"
          stroke="#152430"
          strokeWidth="2"
        />
        <path d="M0 2l70-5 7 6-75 7Z" fill="#57616a" />
        <ellipse
          cx="51"
          cy="19"
          rx="8.5"
          ry="9"
          fill="#526169"
          stroke="#142632"
          strokeWidth="2"
        />
        <ellipse cx="51" cy="19" rx="4.8" ry="5.4" fill="#172834" />
        <path d="M19 17l14-1m-13 7 12-1" stroke="#758287" strokeWidth="1.6" />
      </g>
    </g>
  );
}
export function Finish() {
  return (
    <g pointerEvents="none">
      <rect width="540" height="960" fill="url(#falloff)" />
      <rect
        width="540"
        height="960"
        fill="url(#patina)"
        style={{ mixBlendMode: "soft-light" }}
      />
      <rect
        width="540"
        height="960"
        filter="url(#printGrain)"
        opacity=".15"
        style={{ mixBlendMode: "soft-light" }}
      />
    </g>
  );
}
