const rand = (n: number) => {
  const value = Math.sin(n * 27.463 + 13.37) * 7639.691;
  return value - Math.floor(value);
};

const seats = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 72 }, (_, seat) => {
    const n = row * 73 + seat;
    return {
      n,
      row,
      x: seat * 28 + (row % 2) * 14 + rand(n) * 17 - 46,
      y: 286 + row * 42 + rand(n + 2) * 15,
      scale: 0.43 + row * 0.079 + rand(n + 9) * 0.38,
      color: ["#352735", "#2d283b", "#503345", "#4a3e50", "#252634", "#403045"][
        n % 6
      ],
    };
  }).filter(
    ({ x }) =>
      !(
        (x > 304 && x < 349) ||
        (x > 1082 && x < 1148) ||
        (x > 1736 && x < 1795)
      ),
  ),
).flat();

export function Court({
  seconds,
  portrait = false,
}: {
  seconds: number;
  portrait?: boolean;
}) {
  const impact = Math.max(0, 1 - Math.abs(seconds - 1.62) * 6);
  const celebrate = Math.min(1, Math.max(0, (seconds - 1.6) * 2.2));
  const backdropY = portrait ? -950 : -400;
  const floorEnd = portrait ? 1900 : 1400;
  const vignetteY = portrait ? -950 : -200;
  return (
    <g>
      <defs>
        <linearGradient
          id="court-stands"
          {...(portrait
            ? ({
                gradientUnits: "userSpaceOnUse",
                x1: 0,
                y1: -400,
                x2: 0,
                y2: 1500,
              } as const)
            : { x2: "0", y2: "1" })}
        >
          <stop stopColor="#100d1b" />
          <stop offset=".72" stopColor="#201625" />
          <stop offset="1" stopColor="#3f243b" />
        </linearGradient>
        <linearGradient
          id="court-wood"
          {...(portrait
            ? ({
                gradientUnits: "userSpaceOnUse",
                x1: 0,
                y1: 570,
                x2: 0,
                y2: 1400,
              } as const)
            : { x2: "0", y2: "1" })}
        >
          <stop stopColor="#9e6778" />
          <stop offset=".32" stopColor="#e4ae9a" />
          <stop offset=".68" stopColor="#ffcfab" />
          <stop offset="1" stopColor="#dcac96" />
        </linearGradient>
        <linearGradient id="court-paint" x2=".24" y2="1">
          <stop stopColor="#a82470" />
          <stop offset="1" stopColor="#f055a5" />
        </linearGradient>
        <linearGradient id="court-key" x2=".25" y2="1">
          <stop stopColor="#241d66" />
          <stop offset="1" stopColor="#414bb1" />
        </linearGradient>
        <linearGradient id="court-beam" x2="0" y2="1">
          <stop stopColor="#f9bad2" stopOpacity=".33" />
          <stop offset="1" stopColor="#ffc9ad" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="court-haze">
          <stop stopColor="#c341b5" stopOpacity=".32" />
          <stop offset="1" stopColor="#aa3fa0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="court-flood">
          <stop stopColor="#ffdfbf" stopOpacity=".38" />
          <stop offset="1" stopColor="#ff9cba" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="court-vignette"
          {...(portrait
            ? ({
                gradientUnits: "userSpaceOnUse",
                cx: 0,
                cy: 0,
                r: 1,
                gradientTransform: "translate(960 575) scale(1320 775)",
              } as const)
            : {})}
        >
          <stop offset=".46" stopColor="#180d27" stopOpacity="0" />
          <stop offset="1" stopColor="#13091e" stopOpacity=".55" />
        </radialGradient>
        <clipPath id="court-floor-cut">
          <path d={`M -600 601 Q 960 565 2520 601 V ${floorEnd} H -600 Z`} />
        </clipPath>
      </defs>
      <rect
        x="-600"
        y={backdropY}
        width="3120"
        height={Math.max(1500, floorEnd) - backdropY}
        fill="url(#court-stands)"
      />
      <ellipse cx="720" cy="417" rx="1010" ry="326" fill="url(#court-haze)" />
      <ellipse
        cx="1597"
        cy="297"
        rx="640"
        ry="271"
        fill="url(#court-haze)"
        opacity=".83"
      />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M -700 ${i * 42 + 88} Q 960 ${i * 45 + 195} 2600 ${i * 42 + 78}`}
          fill="none"
          stroke={i === 3 || i === 7 ? "#713062" : "#3b293c"}
          strokeWidth={i === 3 || i === 7 ? 7 : 2}
          opacity={i < 6 ? 0.66 : 0.38}
        />
      ))}
      <path
        d="M 309 598 L 329 277 M 1136 594 L 1098 285 M 1766 594 L 1725 265"
        stroke="#181525"
        strokeWidth="24"
        opacity=".57"
      />
      <path
        d="M -450 87 Q 860 223 2380 60"
        stroke="#a63683"
        strokeWidth="15"
        fill="none"
        opacity=".36"
      />
      <path
        d="M -450 85 Q 860 220 2380 58"
        stroke="#df5bad"
        strokeWidth="4"
        fill="none"
        opacity=".73"
      />
      <path
        d="M -453 257 Q 855 366 2380 236"
        stroke="#b24987"
        strokeWidth="3"
        fill="none"
        opacity=".39"
      />
      {[263, 737, 1183, 1652].map((x, i) => (
        <g key={x} transform={`translate(${x} ${[135, 159, 151, 124][i]})`}>
          <path
            d="M -29 2 L -380 532 H 240 L 27 2 Z"
            fill="url(#court-beam)"
            opacity={i === 1 ? 0.84 : 0.39}
          />
          <ellipse rx="128" ry="50" fill="url(#court-haze)" />
          <path d="M -46 -8 H 46 L 37 5 H -37 Z" fill="#35283c" />
          <path
            d="M -35 0 H 34"
            stroke="#f8c3db"
            strokeWidth="4"
            opacity=".86"
          />
          <path d="M -20 0 H 20" stroke="#fff1e7" strokeWidth="2" />
        </g>
      ))}
      <g aria-hidden>
        {seats.map(({ n, x, y, scale, color, row }) => {
          const lift =
            celebrate * (rand(n) > 0.9 ? Math.sin(seconds * 5 + n) * 3 - 7 : 0);
          return (
            <g
              key={n}
              transform={`translate(${x} ${y + lift}) scale(${scale})`}
              opacity={0.49 + row * 0.054}
            >
              <path d="M -19 23 Q -19 6 -8 3 H 8 Q 17 7 21 23 Z" fill={color} />
              <path
                d="M -8 -1 C -12 -9 -7 -17 1 -17 C 10 -16 13 -9 9 -2 Q 3 6 -3 4 Z"
                fill={n % 3 ? "#664653" : "#7c575e"}
              />
              {n % 9 === 0 && (
                <rect
                  x="15"
                  y="-8"
                  width="2.8"
                  height="4.9"
                  rx=".5"
                  fill={n % 2 ? "#fbbedf" : "#accef4"}
                  opacity=".66"
                />
              )}
            </g>
          );
        })}
      </g>
      <path
        d="M -480 575 Q 922 544 2470 578 L 2470 616 H -480 Z"
        fill="#241c32"
        stroke="#8c5c8a"
        strokeWidth="2"
      />
      <path
        d="M -480 590 Q 924 561 2470 589"
        fill="none"
        stroke="#ff86c9"
        strokeWidth="5"
        opacity=".66"
      />
      <path
        d="M -480 616 Q 948 581 2470 614"
        fill="none"
        stroke="#100e1b"
        strokeWidth="13"
      />
      <g clipPath="url(#court-floor-cut)">
        <rect
          x="-600"
          y="570"
          width="3120"
          height={floorEnd - 570}
          fill="url(#court-wood)"
        />
        <ellipse
          cx="793"
          cy="901"
          rx="1020"
          ry="291"
          fill="url(#court-flood)"
          opacity=".85"
        />
        {Array.from({ length: 30 }, (_, i) => {
          const y = 601 + i * 5.4 + i * i * 0.97;
          return (
            <path
              key={i}
              d={`M -660 ${y + 11} Q 945 ${y - 12} 2500 ${y + 10} M ${((i * 218) % 2260) - 300} ${y} l -11 18`}
              fill="none"
              stroke={i % 3 === 0 ? "#91596e" : "#fff0c8"}
              strokeWidth={i % 4 === 0 ? 2 : 1}
              opacity=".23"
            />
          );
        })}
        <path
          d="M 1118 581 L 1743 581 L 2112 786 Q 1518 887 933 778 Z"
          fill="url(#court-paint)"
          stroke="#b5347a"
          strokeWidth="4"
        />
        <path
          d="M 1290 589 L 1625 590 L 1778 736 L 1175 738 Z"
          fill="url(#court-key)"
          stroke="#9f54a1"
          strokeWidth="4"
        />
        <path
          d="M 1317 590 L 1605 591 L 1749 731 L 1201 734 Z M 1177 738 C 1166 810 1677 813 1778 736"
          fill="none"
          stroke="#e79cc4"
          strokeWidth="3"
          opacity=".66"
        />
        <path
          d="M -158 869 Q 620 628 1117 857 T 2087 964 M -233 1012 Q 542 1182 1170 1090"
          fill="none"
          stroke="#c83a88"
          strokeWidth="6"
          opacity=".72"
        />
        <ellipse
          cx="1452"
          cy="621"
          rx="119"
          ry="24"
          fill="#20214c"
          opacity=".34"
        />
      </g>
      <g data-part="hoop">
        <path
          d="M 1514 594 L 1514 496 Q 1514 440 1492 425 L 1442 391"
          fill="none"
          stroke="#272135"
          strokeWidth="16"
        />
        <rect
          x="1498"
          y="494"
          width="32"
          height="108"
          rx="6"
          fill="#372747"
          stroke="#714367"
          strokeWidth="3"
        />
        <path
          d="M 1358 382 L 1504 381 L 1504 460 L 1357 465 Z"
          fill="#555075"
          fillOpacity=".63"
          stroke="#382438"
          strokeWidth="9"
        />
        <path
          d="M 1358 382 L 1504 381 L 1504 460 L 1357 465 Z M 1404 415 L 1453 415 L 1453 454 L 1404 455 Z"
          fill="none"
          stroke="#f7c4d3"
          strokeWidth="3"
        />
        <path
          d="M 1367 389 L 1477 388 L 1412 455 L 1366 457 Z"
          fill="#d8b4e3"
          opacity=".09"
        />
        <g transform={`translate(1426 458) skewX(${impact * 12})`}>
          <path
            d="M -26 0 Q -20 14 -12 27 Q 0 36 14 27 Q 22 13 25 0 M -18 1 L -5 31 M -7 2 L 7 32 M 4 2 L 15 27 M 16 2 L -5 31 M 25 1 L 5 31 M -6 0 L -17 22 M -20 10 Q 0 19 20 10 M -16 19 Q 0 28 17 19"
            fill="none"
            stroke="#f6dbeb"
            strokeWidth="1.45"
            opacity=".86"
          />
          <ellipse
            cy="-1"
            rx="27"
            ry="7.3"
            fill="none"
            stroke="#372233"
            strokeWidth="6"
          />
          <ellipse
            cy="-2"
            rx="27"
            ry="7.1"
            fill="none"
            stroke="#ff936d"
            strokeWidth="3.5"
          />
        </g>
      </g>
      <rect
        x="-360"
        y={vignetteY}
        width="2640"
        height={portrait ? floorEnd - vignetteY : 1550}
        fill="url(#court-vignette)"
      />
    </g>
  );
}
