import { useLayoutEffect, useRef } from "react";
import {
  AbsoluteFill,
  Html5Audio,
  staticFile,
  useCurrentFrame,
  delayRender,
  continueRender,
} from "remotion";
import cues from "./again-cues.json";

export const styles = [
  "Pixel",
  "Paper",
  "Chalk",
  "Blueprint",
  "Glass",
] as const;
type Style = (typeof styles)[number];
type Point = [number, number];
const ramp = (n: number, a: number, b: number) =>
  Math.max(0, Math.min(1, (n - a) / (b - a)));
const smooth = (n: number) => n * n * (3 - 2 * n);
const rand = (i: number) => {
  const x = Math.sin(i * 78.233 + 1.713) * 43758.5453;
  return x - Math.floor(x);
};
const palettes = {
  Pixel: ["#111028", "#262040", "#423353", "#f8bd5a", "#bd86ff", "#f9eac6"],
  Paper: ["#222024", "#49363b", "#805751", "#e5a846", "#cd99de", "#fff0d3"],
  Chalk: ["#182829", "#233637", "#496263", "#ffc677", "#d7a8ff", "#fff8df"],
  Blueprint: ["#091c39", "#10345a", "#3883a0", "#ffc86c", "#ce9cfc", "#ccf1fc"],
  Glass: ["#111124", "#25273f", "#484665", "#f4ac4e", "#ba87ec", "#fff1cc"],
} as const;

function draw(canvas: HTMLCanvasElement, frame: number, style: Style) {
  const c = canvas.getContext("2d")!;
  const pixel = style === "Pixel",
    paper = style === "Paper",
    chalk = style === "Chalk",
    blue = style === "Blueprint",
    glass = style === "Glass";
  const [bg, panel, edge, gold, violet, ivory] = palettes[style];
  const f = paper
    ? frame - (frame % 3)
    : chalk || pixel
      ? frame - (frame % 2)
      : frame;
  const step = canvas.width / 960;
  c.setTransform(step, 0, 0, step, 0, 0);
  c.globalAlpha = 1;
  c.lineCap = pixel ? "butt" : "round";
  c.lineJoin = "round";
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const path = (pts: Point[], color: string, width = 1, fill = false) => {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    if (fill) {
      c.closePath();
      c.fillStyle = color;
      c.fill();
    } else {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const ellipse = (
    x: number,
    y: number,
    rx: number,
    ry: number,
    color: string,
  ) => {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
    c.fill();
  };
  const ring = (x: number, y: number, r: number, color: string, w = 1) => {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  };
  const label = (
    s: string,
    x: number,
    y: number,
    size: number,
    color: string,
    align: CanvasTextAlign = "left",
  ) => {
    c.font = "bold " + size + "px ComicFilm";
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(s, x, y);
  };
  const panelShape = (pts: Point[], color: string) => {
    path(pts, color, 1, true);
    path([...pts, pts[0]], glass ? "#101021" : bg, glass ? 4 : 1.5);
  };
  const grain = (count: number, seed: number) => {
    for (let i = 0; i < count; i++) {
      const k = i * 3 + seed;
      c.globalAlpha = 0.07 + 0.12 * rand(k + 2);
      rect(960 * rand(k), 540 * rand(k + 1), chalk ? 2.8 : 1.4, 1, ivory);
    }
    c.globalAlpha = 1;
  };
  const studio = () => {
    rect(0, 0, 960, 540, bg);
    if (pixel) {
      for (let row = 0; row < 12; row++)
        for (let col = -1; col < 18; col++) {
          const x = col * 64 + (row % 2) * 32;
          rect(
            x,
            100 + row * 24,
            62,
            21,
            rand(row * 90 + col) > 0.7 ? "#302440" : panel,
          );
          rect(x + 3, 102 + row * 24, 18, 2, edge);
        }
      for (const x of [110, 806]) {
        rect(x, 74, 12, 347, "#17162a");
        rect(x, 74, 3, 347, edge);
        for (let y = 108; y < 420; y += 60) rect(x - 3, y, 18, 6, "#67526a");
      }
    } else if (paper) {
      for (let i = 0; i < 8; i++) {
        const x = i * 130 - 30;
        panelShape(
          [
            [x, 70],
            [x + 130, 65],
            [x + 136, 440],
            [x + 2, 440],
          ],
          i % 2 ? panel : "#523d40",
        );
      }
      for (const x of [115, 787]) {
        panelShape(
          [
            [x, 55],
            [x + 19, 55],
            [x + 24, 428],
            [x - 5, 428],
          ],
          edge,
        );
      }
      for (let i = 0; i < 3; i++)
        panelShape(
          [
            [0, 65 + i * 8],
            [960, 55 + i * 8],
            [960, 65 + i * 8],
            [0, 76 + i * 8],
          ],
          i % 2 ? edge : panel,
        );
    } else if (blue) {
      for (let x = 0; x < 960; x += 20)
        path(
          [
            [x, 20],
            [x, 520],
          ],
          x % 100 ? "#123453" : "#1b466a",
        );
      for (let y = 20; y < 520; y += 20)
        path(
          [
            [0, y],
            [960, y],
          ],
          y % 100 === 20 ? "#1b466a" : "#123453",
        );
      c.setLineDash([6, 5]);
      path(
        [
          [435, 112],
          [435, 452],
          [611, 452],
        ],
        edge,
      );
      c.setLineDash([]);
      path(
        [
          [306, 231],
          [306, 421],
        ],
        edge,
      );
      for (let y = 231; y <= 421; y += 19)
        path(
          [
            [300, y],
            [313, y],
          ],
          edge,
        );
    } else if (glass) {
      for (let i = 0; i < 16; i++) {
        const x = i * 80 - 160;
        panelShape(
          [
            [480, 97],
            [x + 80, 423],
            [x, 423],
          ],
          ["#37344b", "#292b44", "#494158", "#323449"][i % 4],
        );
      }
      for (const r of [132, 222, 312]) ring(480, 97, r, "#131426", 5);
      for (const x of [80, 170, 790, 880]) {
        path(
          [
            [x, 20],
            [x, 420],
          ],
          "#121427",
          7,
        );
      }
    } else {
      for (let i = 0; i < 90; i++) {
        const x = rand(i + 500) * 960,
          y = rand(i + 880) * 480;
        path(
          [
            [x, y],
            [x + 25 + rand(i) * 100, y - 6],
          ],
          "#203031",
          2,
        );
      }
      for (const x of [120, 820]) {
        path(
          [
            [x, 84],
            [x + 1, 417],
            [x + 17, 417],
            [x + 14, 85],
          ],
          edge,
        );
      }
    }
    const cone: Point[] = [
      [429, 119],
      [533, 119],
      [687, 422],
      [279, 422],
    ];
    c.globalAlpha = pixel ? 0.15 : 0.12;
    path(cone, ivory, 1, true);
    c.globalAlpha = 1;
    path(
      [
        [447, 27],
        [447, 102],
      ],
      edge,
      2,
    );
    path(
      [
        [515, 27],
        [515, 102],
      ],
      edge,
      2,
    );
    panelShape(
      [
        [425, 118],
        [443, 99],
        [520, 99],
        [540, 118],
      ],
      edge,
    );
    rect(431, 118, 102, 4, ivory);
    rect(0, 423, 960, 94, bg);
    path(
      [
        [0, 422],
        [960, 422],
      ],
      edge,
      2,
    );
    for (let x = -180; x < 1200; x += 95)
      path(
        [
          [480 + (x - 480) * 0.75, 423],
          [x, 520],
        ],
        panel,
        2,
      );
    if (pixel) for (let x = 0; x < 960; x += 20) rect(x, 425, 12, 3, edge);
  };
  const limb = (points: Point[], color: string, w: number) => {
    if (paper) {
      path(points, "#24191e", w + 4);
      path(points, color, w);
      ellipse(points[1][0], points[1][1], 3, 3, "#97775a");
    } else if (blue) {
      path(points, color, w);
      path(points, bg, Math.max(1, w - 2));
      for (const [x, y] of points) ring(x, y, 3, color);
    } else if (glass) {
      path(points, "#100f18", w + 5);
      path(points, color, w);
      path(
        points.map(([x, y]) => [x - 1, y - 1]),
        ivory,
        1,
      );
    } else if (chalk) {
      for (let j = 0; j < 3; j++)
        path(
          points.map(([x, y], i) => [
            x + 2 * (rand(i + j + f / 2) - 0.5),
            y + 2 * (rand(i + j + 10 + f / 2) - 0.5),
          ]),
          color,
          w - j * 1.1,
        );
    } else {
      for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i - 1],
          [a, b] = points[i];
        const n = Math.ceil(Math.hypot(a - x, b - y) / 2);
        for (let j = 0; j <= n; j++)
          rect(
            x + ((a - x) * j) / n - w / 2,
            y + ((b - y) * j) / n - w / 2,
            w,
            w,
            color,
          );
      }
    }
  };
  const person = (
    x: number,
    scale: number,
    bend: number,
    hand: Point,
    shadow: boolean,
    wrapped: boolean,
  ) => {
    c.save();
    c.translate(x, 421);
    c.scale(scale, scale);
    const color = shadow ? violet : gold,
      hip: Point = [-19 * bend, -72 + 17 * bend],
      shoulder: Point = [12 * bend, -132 + 47 * bend + Math.sin(f / 8) * 1.3];
    const knee: Point = [8 + 19 * bend, -34 + 8 * bend];
    const chains: Point[][] = [
      [hip, [-15 + 14 * bend, -37], [-24, -2], [-12, -2]],
      [hip, knee, [19, -2], [32, -2]],
      [hip, [hip[0] - 2, hip[1] - 17], shoulder],
      [shoulder, [hand[0] * 0.35, hand[1] - 9], [hand[0] - 9, hand[1] + 2]],
      [shoulder, [hand[0] * 0.64, hand[1] - 12], hand],
    ];
    for (const chain of chains) {
      limb(chain, color, paper ? 10 : glass ? 9 : 7);
      if (shadow) path(chain, "#06050b", 4);
    }
    if (wrapped) rect(hand[0] - 9, hand[1] - 5, 13, 10, ivory);
    c.translate(shoulder[0] + 11, shoulder[1] - 28);
    c.rotate(0.08 * bend);
    c.scale(1 + 0.035 * bend, 1 - 0.04 * bend);
    const outline: Point[] = Array.from(
      { length: glass ? 12 : paper ? 21 : 40 },
      (_, i) => {
        const n = glass ? 12 : paper ? 21 : 40,
          a = (i * 2 * Math.PI) / n,
          r = 37 + (paper ? rand(i) * 3 : 0);
        return [Math.cos(a) * r, Math.sin(a) * r];
      },
    );
    const face = shadow ? "#050409" : blue ? bg : gold;
    if (paper) {
      c.save();
      c.translate(4, 5);
      path(outline, "#261b22", 1, true);
      c.restore();
    }
    path(outline, face, 1, true);
    path(
      [...outline, outline[0]],
      shadow ? violet : blue || chalk ? color : edge,
      blue ? 2 : 3,
    );
    if (glass && !shadow) {
      panelShape(
        [
          [-36, -7],
          [-18, -32],
          [5, -35],
          [-6, -12],
          [-20, 13],
        ],
        "#ffd477",
      );
      panelShape(
        [
          [-20, 13],
          [-6, -12],
          [0, 20],
          [-8, 34],
        ],
        "#c5823c",
      );
    }
    if (chalk && !shadow)
      for (let i = 0; i < 43; i++) {
        const y = rand(i) * 64 - 32,
          x = Math.sqrt(34 * 34 - y * y);
        path(
          [
            [-x, y],
            [x, y - 4],
          ],
          "#ffe2a5",
          0.7,
        );
      }
    if (blue && !shadow) {
      c.setLineDash([3, 4]);
      ring(0, 0, 43, edge);
      c.setLineDash([]);
      path(
        [
          [-47, 0],
          [-31, 0],
        ],
        edge,
      );
    }
    if (pixel && !shadow) {
      rect(-24, -22, 13, 4, "#ffdd8b");
      rect(-28, -18, 5, 9, "#ffdd8b");
    }
    const ink = shadow ? violet : blue ? gold : "#25191c";
    for (const ex of [7, 23]) {
      if (shadow)
        path(
          [
            [ex - 4, -2],
            [ex + 4, 0],
          ],
          ink,
          2,
        );
      else {
        ellipse(ex, 1, 2.3, 2.3, ink);
        path(
          [
            [ex - 5, -10 + (ex === 7 ? -3 : 2) * bend],
            [ex + 4, -10 + (ex === 7 ? 2 : -3) * bend],
          ],
          ink,
          2.6,
        );
      }
    }
    if (!shadow)
      path(
        [
          [10, 16],
          [16, 17 - bend * 3],
          [23, 14],
        ],
        ink,
        2,
      );
    c.restore();
  };
  const bar = (y: number) => {
    path(
      [
        [465, y],
        [595, y],
      ],
      ivory,
      4,
    );
    for (const x of [485, 575]) {
      if (pixel) {
        rect(x - 12, y - 17, 24, 34, edge);
        rect(x - 7, y - 22, 14, 44, "#afa1ba");
        rect(x - 4, y - 17, 4, 34, panel);
      } else if (glass) {
        panelShape(
          [
            [x - 14, y - 10],
            [x - 8, y - 21],
            [x + 8, y - 21],
            [x + 14, y - 10],
            [x + 13, y + 14],
            [x, y + 22],
            [x - 13, y + 13],
          ],
          "#87a2ad",
        );
        path(
          [
            [x - 8, y - 21],
            [x + 6, y + 7],
            [x - 13, y + 13],
          ],
          bg,
          3,
        );
      } else {
        for (let i = 0; i < 2; i++) {
          const a = x - 12 + i * 12;
          rect(a, y - 19, 10, 39, blue ? bg : edge);
          path(
            [
              [a, y + 19],
              [a, y - 19],
              [a + 10, y - 19],
              [a + 10, y + 19],
              [a, y + 19],
            ],
            blue || chalk ? ivory : "#bca89e",
            1.5,
          );
        }
      }
    }
  };
  rect(0, 0, 960, 540, bg);
  if (frame < cues.title) {
    const day2 = frame >= cues.wrap;
    if (frame >= cues.wrap && frame < cues.returnToFloor) {
      studio();
      c.fillStyle = bg;
      c.globalAlpha = 0.89;
      c.fillRect(0, 80, 960, 380);
      c.globalAlpha = 1;
      c.save();
      c.translate(480, 280);
      c.rotate(-0.43);
      limb(
        [
          [-246, 2],
          [-60, 0],
          [175, 0],
        ],
        gold,
        40,
      );
      const t = smooth(ramp(f, cues.wrap + 4, cues.wrap + 19));
      for (let j = 0; j < 6; j++) {
        const x = 24 + j * 12;
        panelShape(
          [
            [x, -22],
            [x + 16, -21],
            [x + 12, 21],
            [x - 2, 22],
          ],
          ivory,
        );
      }
      path(
        [
          [95, -13],
          [116 - 17 * t, -45 + 31 * t],
          [192 - 92 * t, -62 + 50 * t],
        ],
        ivory,
        12,
      );
      c.restore();
    } else {
      const pickup = day2 ? cues.retry : cues.grip;
      const lift = day2
        ? 63 *
          smooth(ramp(f, pickup + 7, cues.rep)) *
          (1 - smooth(ramp(f, cues.rep + 7, cues.setDown)))
        : 35 *
            smooth(ramp(f, cues.strain, cues.drop - 12)) *
            (1 - ramp(f, cues.drop - 6, cues.drop)) +
          6 * Math.sin(Math.PI * ramp(f, cues.drop, cues.drop + 7));
      const reach =
        smooth(ramp(f, pickup - 15, pickup)) *
        (1 -
          0.74 *
            smooth(
              ramp(
                f,
                day2 ? cues.setDown : cues.drop,
                day2 ? cues.setDown + 8 : cues.drop + 10,
              ),
            ));
      const bend =
        0.08 +
        reach * (0.87 - lift / 83) +
        (!day2 ? 0.32 * ramp(f, cues.drop, cues.drop + 9) : 0);
      const presence = day2
        ? 1 - ramp(f, cues.returnToFloor, cues.rep + 10)
        : ramp(f, cues.shadow - 5, cues.shadow + 9);
      c.save();
      const zoom = 1 + 0.07 * smooth(ramp(f, cues.drop + 7, cues.wrap));
      c.translate(480, 354);
      c.scale(zoom, zoom);
      c.translate(-480, -354);
      studio();
      if (presence > 0) {
        c.save();
        c.globalAlpha = presence;
        person(655, 1.13 + 0.32 * presence, 0.04, [28, -48], true, false);
        c.restore();
      }
      bar(401 - lift);
      person(
        450,
        1,
        bend,
        [
          26 + 54 * reach,
          (-47 + 16 * bend) * (1 - reach) + (-20 - lift) * reach,
        ],
        false,
        day2,
      );
      const hit = 1 - ramp(frame, cues.drop, cues.drop + 10);
      if (frame >= cues.drop && hit > 0) {
        c.globalAlpha = hit;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          path(
            [
              [530 + Math.cos(a) * 70, 401 + Math.sin(a) * 19],
              [530 + Math.cos(a) * 91, 401 + Math.sin(a) * 32],
            ],
            ivory,
            2,
          );
        }
        c.globalAlpha = 1;
      }
      c.restore();
      c.globalAlpha = day2
        ? ramp(frame, 139, 148) * (1 - ramp(frame, 202, 211))
        : ramp(frame, 1, 12) * (1 - ramp(frame, 47, 58));
      label(
        day2 ? "He came back anyway." : "The weight never changed.",
        480,
        59,
        21,
        ivory,
        "center",
      );
      c.globalAlpha = 1;
      if (!day2) {
        c.globalAlpha = ramp(frame, 84, 91);
        label("Stay down.", 734, 233, 27, violet);
        c.globalAlpha = 1;
      }
      if (day2 && frame >= cues.rep) {
        c.globalAlpha = 1 - ramp(frame, 218, 228);
        label(
          "+1 REP",
          589,
          275 - 30 * smooth(ramp(frame, 196, 207)),
          35,
          ivory,
        );
        c.globalAlpha = 1;
      }
    }
    label(day2 ? "DAY 02" : "DAY 01", 43, 59, 18, ivory);
  } else {
    const fade = 1 - ramp(frame, cues.fadeOut, 299);
    c.globalAlpha = fade;
    const count = cues.titleLetters.filter((n) => frame >= n).length;
    label(
      "A G A I N".slice(0, Math.max(0, count * 2 - 1)),
      480,
      248,
      102,
      ivory,
      "center",
    );
    const width = Math.round(355 * ramp(frame, 249, 257));
    if (width > 1) {
      const pts: Point[] = Array.from({ length: width }, (_, i) => [
        303 + i,
        274 + 3 * Math.sin(i / 14),
      ]);
      path(pts, violet, glass ? 6 : 3);
    }
    c.globalAlpha = fade * ramp(frame, 254, 262);
    label("One rep was enough.", 480, 338, 29, ivory, "center");
    c.globalAlpha = fade * ramp(frame, 269, 276);
    label("For today.", 480, 380, 23, violet, "center");
    c.globalAlpha = 1;
  }
  if (chalk || paper)
    grain(chalk ? 2300 : 1000, chalk ? Math.floor(frame / 3) % 4 : 0);
  if (frame >= cues.fadeOut) {
    c.globalAlpha = ramp(frame, cues.fadeOut, 299);
    rect(0, 0, 960, 540, "black");
    c.globalAlpha = 1;
  }
  rect(0, 0, 960, 20, "black");
  rect(0, 520, 960, 20, "black");
}

const fontLoads = new Map<string, Promise<void>>();
export function AgainStyle({ style }: { style: Style }) {
  const frame = useCurrentFrame(),
    ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const handle = delayRender("Drawing " + style);
    const url = staticFile("fonts/ComicNeue-Bold.ttf");
    if (!fontLoads.has(url))
      fontLoads.set(
        url,
        new FontFace("ComicFilm", "url(" + JSON.stringify(url) + ")", {
          weight: "bold",
        })
          .load()
          .then((font) => {
            document.fonts.add(font);
          }),
      );
    let active = true;
    fontLoads
      .get(url)!
      .then(() => {
        if (active && ref.current) draw(ref.current, frame, style);
      })
      .finally(() => continueRender(handle));
    return () => {
      active = false;
    };
  }, [style, frame]);
  const width = style === "Pixel" ? 480 : 1920;
  return (
    <AbsoluteFill style={{ background: "black" }}>
      <canvas
        ref={ref}
        width={width}
        height={(width * 9) / 16}
        style={{
          width: "100%",
          height: "100%",
          imageRendering: style === "Pixel" ? "pixelated" : "auto",
        }}
      />
      <Html5Audio src={staticFile("again-sfx.wav")} />
    </AbsoluteFill>
  );
}
