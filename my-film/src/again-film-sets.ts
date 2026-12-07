import {
  board,
  cut,
  floor,
  glow,
  line,
  mark,
  motes,
  oval,
  rect,
  rnd,
} from "./again-film-art";

type Surface = CanvasRenderingContext2D;
const wood = "#171820";
const edge = "#4D4C51";

function beam(
  c: Surface,
  x: number,
  y: number,
  width: number,
  height: number,
  spread: number,
  color: string,
) {
  const gradient = c.createLinearGradient(0, y, 0, y + height);
  gradient.addColorStop(0, color + "44");
  gradient.addColorStop(1, color + "08");
  c.beginPath();
  c.moveTo(x - width / 2, y);
  c.lineTo(x + width / 2, y);
  c.lineTo(x + spread, y + height);
  c.lineTo(x - spread, y + height);
  c.closePath();
  c.fillStyle = gradient;
  c.fill();
}

function lamp(
  c: Surface,
  x: number,
  y: number,
  width: number,
  depth: number,
  lit: boolean,
) {
  if (lit) {
    beam(c, x, y + 1, width, depth, depth * 0.76 + width / 2, "#FFE3AA");
    glow(c, x, y + 2, width * 2.45, depth * 0.4, "#FFD29A", 0.28);
    glow(c, x, y + depth, depth * 0.93, depth * 0.24, "#ECC29C", 0.19);
  }
  line(
    c,
    [
      [x - width * 0.27, 15],
      [x - width * 0.27, y - 20],
    ],
    "#505056",
    1.4,
  );
  line(
    c,
    [
      [x + width * 0.26, 15],
      [x + width * 0.26, y - 20],
    ],
    "#45444B",
    1.2,
  );
  cut(
    c,
    [
      [x - width * 0.5, y],
      [x - width * 0.37, y - 16],
      [x + width * 0.34, y - 17],
      [x + width * 0.5, y],
    ],
    "#302A30",
    "#696064",
  );
  mark(
    c,
    [x - width * 0.47, y + 1],
    [x + width * 0.47, y + 1],
    lit ? "#FFF0CC" : "#5A5351",
    2.7,
    2,
  );
}

function floorboards(c: Surface, color = "#13141A") {
  rect(c, 0, floor, 960, 115, color);
  for (let i = -4; i < 16; i++) {
    const x = i * 91;
    mark(c, [480 + (x - 480) * 0.73, floor + 2], [x, 540], "#333037", 0.72, i);
  }
  for (let i = 0; i < 64; i++) {
    const x = rnd(i * 2) * 988 - 14;
    const y = floor + 3 + rnd(i * 2 + 1) * 105;
    line(
      c,
      [
        [x, y],
        [x + 3 + rnd(i) * 36, y + 0.7],
      ],
      i % 2 ? "#28262A" : "#201E22",
      0.55,
    );
  }
  mark(c, [0, floor], [960, floor], "#77717A", 0.95, 9);
}

const gymBoards = new Map<boolean, HTMLCanvasElement>();
export function gym(c: Surface, t: number, lit = true) {
  if (!gymBoards.has(lit)) {
    gymBoards.set(
      lit,
      board((g) => {
        rect(g, 0, 0, 960, 540, "#101017");
        rect(g, 0, 57, 960, 371, "#1C1A21");
        for (let i = 0; i < 9; i++) {
          const x = i * 121 - 45;
          cut(
            g,
            [
              [x + 1, 81 - (i % 3) * 4],
              [x + 116, 78],
              [x + 119, 424],
              [x - 3, 425],
            ],
            i % 2 ? "#252029" : "#211C23",
            "#100F15",
            1.5,
          );
          mark(g, [x + 5, 91], [x + 6, 413], "#3A3037", 0.85, i);
        }
        for (let i = 0; i < 125; i++) {
          const x = rnd(i * 5) * 970;
          const y = 89 + rnd(i * 5 + 1) * 331;
          const w = 5 + rnd(i * 5 + 2) * 50;
          line(
            g,
            [
              [x, y],
              [x + w * 0.5, y - 0.2],
              [x + w, y - w * 0.024],
            ],
            i % 4 ? "#302932" : "#423741",
            0.45 + rnd(i) * 0.5,
          );
        }
        floorboards(g);
        for (const x of [51, 826]) {
          cut(
            g,
            [
              [x + 3, 76],
              [x + 15, 76],
              [x + 20, 425],
              [x - 3, 425],
            ],
            "#2B252D",
            "#514451",
          );
          rect(g, x + 12, 80, 5, 341, "#17151B");
        }
        cut(
          g,
          [
            [0, 78],
            [960, 75],
            [960, 92],
            [0, 97],
          ],
          "#2C252D",
          "#493943",
        );
        mark(g, [0, 95], [960, 91], "#574850", 0.9, 14);
        lamp(g, 499, 122, 96, floor - 123, lit);
        cut(
          g,
          [
            [86, 202],
            [245, 201],
            [246, 425],
            [86, 425],
          ],
          "#14141C",
          "#524852",
          1.4,
        );
        cut(
          g,
          [
            [92, 207],
            [239, 206],
            [240, 425],
            [91, 425],
          ],
          "#1B1921",
          "#312933",
        );
        cut(
          g,
          [
            [108, 224],
            [218, 222],
            [222, 424],
            [105, 424],
          ],
          "#29232C",
          "#50444F",
        );
        line(
          g,
          [
            [212, 334],
            [212, 349],
            [205, 350],
          ],
          "#80757B",
          1.8,
        );
        for (const x of [300, 323, 803]) {
          line(
            g,
            [
              [x - 2, 422],
              [x, 387],
              [x + 14, 386],
            ],
            "#3F3B43",
            3,
          );
        }
        cut(
          g,
          [
            [292, 382],
            [365, 381],
            [373, 389],
            [290, 390],
          ],
          "#242128",
          "#5B5059",
        );
        for (const y of [270, 313, 356]) {
          cut(
            g,
            [
              [758, y],
              [823, y - 2],
              [825, y + 4],
              [756, y + 6],
            ],
            "#2E2930",
            "#534953",
          );
        }
        line(
          g,
          [
            [761, 268],
            [757, 424],
            [751, 424],
          ],
          "#413B44",
          2.8,
        );
        for (let i = 0; i < 5; i++) {
          const x = 792 + i * 5;
          cut(
            g,
            [
              [x, 347],
              [x + 3, 328 - i],
              [x + 7, 327 - i],
              [x + 7, 347],
            ],
            "#28262F",
            "#5B525B",
            0.65,
          );
        }
        // A clean slate waits on the far wall for the first tally.
        cut(
          g,
          [
            [682, 210],
            [748, 208],
            [750, 301],
            [681, 300],
          ],
          "#111820",
          "#6C616B",
          1.5,
        );
        mark(g, [687, 294], [746, 295], "#3C383F", 0.85, 3);
        if (!lit) rect(g, 0, 0, 960, 540, "rgba(7,8,15,0.54)");
      }),
    );
  }
  c.drawImage(gymBoards.get(lit)!, 0, 0, 960, 540);
  if (lit) motes(c, t, 335, 131, 334, 288, "#F8D7A3", 30);
}

let roomBoard: HTMLCanvasElement;
export function room(c: Surface, t: number) {
  roomBoard ??= board((g) => {
    rect(g, 0, 0, 960, 540, "#12131D");
    for (let i = 0; i < 12; i++) {
      const x = i * 92;
      cut(
        g,
        [
          [x - 5, 30],
          [x + 88, 24],
          [x + 89, floor],
          [x - 2, floor],
        ],
        i % 2 ? "#19191F" : "#1B1B23",
        "#101116",
      );
    }
    floorboards(g, "#111219");
    cut(
      g,
      [
        [666, 123],
        [861, 122],
        [862, 334],
        [665, 335],
      ],
      "#121923",
      "#4C4B5E",
      3,
    );
    glow(g, 759, 200, 98, 120, "#6C85B0", 0.36);
    oval(g, 802, 182, 19, 18, "#B4B7CD");
    oval(g, 810, 176, 16, 16, "#354258");
    mark(g, [758, 127], [761, 327], "#625E6F", 2.2);
    mark(g, [669, 249], [858, 248], "#625E6F", 2.2);
    cut(
      g,
      [
        [202, 328],
        [437, 323],
        [464, 351],
        [199, 353],
      ],
      "#362B33",
      "#5B4D5B",
      1.5,
    );
    cut(
      g,
      [
        [199, 350],
        [460, 349],
        [458, 391],
        [199, 398],
      ],
      "#26202A",
      "#4B3E4B",
    );
    for (const x of [213, 437])
      line(
        g,
        [
          [x, 388],
          [x - 4, 425],
        ],
        "#4B414C",
        4,
      );
    cut(
      g,
      [
        [194, 323],
        [258, 304],
        [306, 317],
        [295, 333],
        [201, 337],
      ],
      "#514452",
      "#716172",
    );
    cut(
      g,
      [
        [555, 360],
        [655, 360],
        [643, 372],
        [553, 372],
      ],
      "#362C35",
      "#5F5159",
    );
    for (const x of [559, 637])
      line(
        g,
        [
          [x, 373],
          [x + 2, 425],
        ],
        "#4F424C",
        4,
      );
    line(
      g,
      [
        [619, 353],
        [618, 286],
        [593, 257],
      ],
      "#5F5259",
      4,
    );
    beam(g, 583, 275, 37, 152, 113, "#FFD49E");
    glow(g, 583, 280, 149, 110, "#FFD49E", 0.2);
    glow(g, 575, 410, 174, 54, "#E3B38B", 0.22);
    cut(
      g,
      [
        [561, 274],
        [573, 249],
        [592, 248],
        [609, 273],
      ],
      "#362A2C",
      "#7E5E55",
    );
    line(
      g,
      [
        [563, 274],
        [604, 273],
      ],
      "#FFE0A7",
      2.4,
    );
    for (let i = 0; i < 44; i++) {
      const x = rnd(i + 74) * 950;
      const y = rnd(i + 169) * 340 + 55;
      line(
        g,
        [
          [x, y],
          [x + 14 + rnd(i) * 18, y - 1],
        ],
        "#2C2934",
        0.75,
      );
    }
  });
  c.drawImage(roomBoard, 0, 0, 960, 540);
  motes(c, t, 510, 276, 144, 141, "#F6DCA8", 17);
}

let farCity: HTMLCanvasElement;
let nearCity: HTMLCanvasElement;
let streetDeck: HTMLCanvasElement;
const tile = 960;

function cityLayer(g: Surface, far: boolean) {
  const count = far ? 13 : 9;
  const step = tile / count;
  for (let i = 0; i < count; i++) {
    const x = i * step;
    const top = (far ? 143 : 219) + rnd(i + (far ? 27 : 2)) * (far ? 133 : 85);
    const right = x + step - (far ? 4 : 10 + rnd(i + 65) * 23);
    const bottom = far ? 428 : floor;
    cut(
      g,
      [
        [x, bottom],
        [x + 1, top + 2],
        [x + (right - x) * 0.67, top],
        [right, top + 3],
        [right, bottom],
      ],
      far ? (i % 2 ? "#242332" : "#292639") : i % 2 ? "#303040" : "#282834",
      far ? "#343044" : "#494351",
      far ? 0.8 : 1,
    );
    if (i % 3 === 0) {
      cut(
        g,
        [
          [x + 9, top],
          [x + 10, top - 14],
          [x + 30, top - 14],
          [x + 31, top],
        ],
        far ? "#211C2B" : wood,
        "#414052",
      );
      line(
        g,
        [
          [x + 17, top - 15],
          [x + 16, top - 36],
        ],
        "#4A4456",
        1.1,
      );
    }
    for (let row = 0; top + row * 22 < 375; row++) {
      for (let col = 0; x + 22 + col * 19 < right; col++) {
        const lit = rnd(i * 50 + row * 4 + col) > (far ? 0.78 : 0.73);
        const yy = top + 13 + row * 22;
        const xx = x + 10 + col * 19;
        rect(
          g,
          xx,
          yy,
          far ? 4 : 7,
          far ? 5 : 10,
          lit ? (far ? "#8D6D70" : "#B48B66") : far ? "#191722" : "#201E2A",
        );
        if (lit && !far) rect(g, xx + 1, yy + 1, 4, 2, "#CFAD81");
      }
    }
    if (!far) {
      mark(g, [x + 4, top + 7], [right - 2, top + 7], "#60505C", 1, i);
      if (i % 3 === 1) {
        cut(
          g,
          [
            [x + 8, 369],
            [right - 5, 368],
            [right, 382],
            [x + 3, 382],
          ],
          "#534050",
          "#665261",
        );
        line(
          g,
          [
            [x + 9, 385],
            [right - 6, 385],
            [right - 6, floor - 2],
          ],
          "#514652",
        );
      }
    }
  }
}

function scroll(c: Surface, image: HTMLCanvasElement, offset: number) {
  const x = -(((offset % tile) + tile) % tile);
  c.drawImage(image, x, 0, tile, 540);
  c.drawImage(image, x + tile, 0, tile, 540);
}

export function city(
  c: Surface,
  t: number,
  distance: number,
  rain = false,
  dawn = 0,
) {
  farCity ??= board((g) => cityLayer(g, true));
  nearCity ??= board((g) => cityLayer(g, false));
  streetDeck ??= board((g) => {
    floorboards(g, "#14151E");
    rect(g, 0, 427, 960, 16, "#252431");
    for (let i = 0; i < 13; i++) {
      mark(g, [i * 80, 427], [i * 80 + 4, 442], "#4E4856", 0.9, i);
    }
    for (let i = 0; i < 16; i++) {
      const x = rnd(i + 68) * 945;
      const y = 449 + rnd(i) * 65;
      mark(g, [x, y], [x + 10 + rnd(i + 1) * 48, y - 1], "#44414F", 0.85, i);
    }
  });
  const gradient = c.createLinearGradient(0, 0, 0, 425);
  gradient.addColorStop(0, "#141323");
  gradient.addColorStop(1, dawn > 0 ? "#5B354C" : "#2C283C");
  c.fillStyle = gradient;
  c.fillRect(0, 0, 960, 540);
  const moonX = 745 - ((distance * 0.011) % 190);
  const moonY = dawn > 0 ? 159 : 118;
  glow(c, moonX, moonY, 208, 165, dawn > 0 ? "#C49179" : "#9A99D4", 0.3);
  oval(
    c,
    moonX,
    moonY,
    dawn > 0 ? 23 : 18,
    dawn > 0 ? 22 : 18,
    dawn > 0 ? "#E7AC85" : "#BCB6D9",
  );
  if (dawn === 0) oval(c, moonX + 7, moonY - 5, 15, 16, "#4B435C");
  for (let i = 0; i < 14; i++) {
    const x = rnd(i) * 950;
    const y = 87 + rnd(i + 20) * 198;
    mark(c, [x, y], [x + 15 + rnd(i + 2) * 45, y - 2], "#62516A", 0.65, i);
  }
  scroll(c, farCity, distance * 0.2);
  scroll(c, nearCity, distance * 0.52);
  scroll(c, streetDeck, distance);
  const step = 320;
  for (let i = 0; i < 5; i++) {
    const x = 100 + i * step - (((distance % step) + step) % step);
    if (x < -120 || x > 1070) continue;
    glow(c, x + 23, 281, 82, 111, "#FFD4A2", 0.23);
    glow(c, x + 22, floor, 117, 37, "#F6BF92", 0.23);
    line(
      c,
      [
        [x, 424],
        [x + 2, 291],
        [x + 8, 273],
        [x + 23, 271],
      ],
      "#12121B",
      5,
    );
    mark(c, [x - 2, 421], [x, 285], "#71626C", 1.05, i);
    cut(
      c,
      [
        [x + 15, 269],
        [x + 28, 268],
        [x + 35, 277],
        [x + 13, 277],
      ],
      "#332933",
      "#66535D",
    );
    line(
      c,
      [
        [x + 15, 277],
        [x + 33, 277],
      ],
      "#FFD7A3",
      2,
    );
  }
  if (rain) {
    c.save();
    for (let i = 0; i < 92; i++) {
      const x = ((rnd(i * 8) * 1120 + t * (80 + (i % 7))) % 1100) - 45;
      const y = (rnd(i * 8 + 1) * 540 + t * (180 + (i % 4) * 28)) % 545;
      c.globalAlpha = 0.12 + rnd(i + 5) * 0.34;
      line(
        c,
        [
          [x, y],
          [x + 4, y + 12 + rnd(i) * 12],
        ],
        "#AEADC5",
        0.9,
      );
      if (i % 7 === 0)
        oval(c, x, floor + 13 + (i % 51), 5 + (t % 1) * 10, 1, "#85778F");
    }
    c.restore();
  }
}

export function threshold(c: Surface, t: number, open: number) {
  city(c, t, 53);
  c.save();
  cut(
    c,
    [
      [-8, 69],
      [672, 65],
      [695, 127],
      [690, floor],
      [0, floor],
    ],
    "#24212A",
    "#53505C",
    2,
  );
  line(
    c,
    [
      [0, 103],
      [685, 97],
    ],
    "#74616A",
    2,
  );
  for (let row = 0; row < 11; row++) {
    const y = 114 + row * 27;
    mark(c, [0, y], [686, y - 1], "#3A343F", 0.8, row);
    for (let col = 0; col < 13; col++) {
      const x = col * 58 + (row % 2) * 24;
      line(
        c,
        [
          [x, y],
          [x + 0.6, y + 23],
        ],
        "#302C35",
        1,
      );
    }
  }
  cut(
    c,
    [
      [451, 170],
      [652, 167],
      [652, floor],
      [448, floor],
    ],
    "#101017",
    "#655861",
    3,
  );
  if (open > 0) {
    const opacity = c.globalAlpha;
    c.globalAlpha *= 0.5 + open * 0.5;
    glow(c, 583, 365, 194 * open, 147, "#FFD08B", 0.38);
    glow(c, 611, floor + 10, 184 * open, 35, "#FFD0A0", 0.42);
    cut(
      c,
      [
        [454, 181],
        [649, 180],
        [649, floor],
        [452, floor],
      ],
      "#494044",
    );
    beam(c, 565, 195, 35, 230, 82, "#F1C184");
    c.globalAlpha = opacity;
  }
  c.beginPath();
  c.rect(451, 168, 201, floor - 168);
  c.clip();
  const x = 453 - open * 169;
  cut(
    c,
    [
      [x, 178],
      [x + 196, 176],
      [x + 196, floor],
      [x - 2, floor],
    ],
    "#312A33",
    "#7C6370",
    1.6,
  );
  for (let j = 0; j < 8; j++) {
    const yy = 197 + j * 27;
    mark(c, [x + 2, yy], [x + 195, yy - 2], edge, 1.1, j);
  }
  line(
    c,
    [
      [x + 178, 325],
      [x + 181, 325],
      [x + 180, 347],
      [x + 174, 347],
    ],
    "#9A8588",
    2.4,
  );
  c.restore();
}
