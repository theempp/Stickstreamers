import { readFileSync, writeFileSync } from "node:fs";

const cues = JSON.parse(
  readFileSync(new URL("../src/again-film-cues.json", import.meta.url), "utf8"),
);
const { end, events, shots } = cues;
const rate = 48000;
const total = end * rate;
const left = new Float32Array(total);
const right = new Float32Array(total);
const sine = (cycles) => Math.sin(2 * Math.PI * cycles);
const limit = (number) => Math.max(0, Math.min(1, number));
let seed = 21817;

function noise() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
}

function mix(
  start,
  duration,
  gain,
  pan,
  signal,
  attack = 0.012,
  release = 0.045,
) {
  const index = Math.round(start * rate);
  const count = Math.min(Math.round(duration * rate), total - index);
  const leftGain = gain * Math.sqrt((1 - pan) / 2);
  const rightGain = gain * Math.sqrt((1 + pan) / 2);
  for (let i = 0; i < count; i++) {
    const t = i / rate;
    const envelope = limit(t / attack) * limit((count - i) / (release * rate));
    const value = signal(t) * envelope;
    left[index + i] += value * leftGain;
    right[index + i] += value * rightGain;
  }
}

function scuff(at, gain, pan, duration = 0.24) {
  let filtered = 0;
  mix(
    at,
    duration,
    gain,
    pan,
    (t) => {
      const white = noise();
      filtered += (white - filtered) * 0.16;
      return (
        (filtered * 2.2 + (white - filtered) * 0.28) *
        (0.8 + 0.2 * sine(36 * t)) *
        Math.exp(-t * 7)
      );
    },
    0.018,
    0.055,
  );
}

function step(at, gain = 0.16, pan = 0, street = false) {
  mix(
    at,
    0.21,
    gain,
    pan,
    (t) =>
      0.72 * sine(58 * t + 0.27 * (1 - Math.exp(-49 * t))) * Math.exp(-29 * t) +
      (street ? 0.35 : 0.19) * noise() * Math.exp(-33 * t),
    0.007,
  );
  scuff(at + 0.018, gain * 0.44, pan, 0.18);
}

function metal(at, gain, pan = 0.03, hard = false) {
  mix(
    at,
    hard ? 1.27 : 0.67,
    gain,
    pan,
    (t) => {
      const attack =
        sine((hard ? 44 : 61) * t + 2.25 * (1 - Math.exp(-21 * t))) *
        Math.exp(-15 * t);
      const ring =
        (sine(331 * t) + 0.49 * sine(596 * t) + 0.28 * sine(1211 * t)) *
        Math.exp(-(hard ? 5 : 12) * t);
      return 0.7 * attack + 0.31 * ring + 0.18 * noise() * Math.exp(-49 * t);
    },
    0.003,
  );
}

function breath(at, gain, duration) {
  let filtered = 0;
  mix(
    at,
    duration,
    gain,
    -0.08,
    (t) => {
      const white = noise();
      filtered += (white - filtered) * (0.032 + 0.083 * sine(t / duration / 2));
      return (
        (filtered * 2.4 + (white - filtered) * 0.09) *
        Math.sin((Math.PI * t) / duration) *
        (0.8 + 0.2 * sine(4.6 * t))
      );
    },
    0.1,
    0.13,
  );
}

function undertone(at, duration, gain, pitch, pan = 0.14) {
  mix(
    at,
    duration,
    gain,
    pan,
    (t) =>
      (sine(pitch * t + 3.6 * Math.log1p(t)) +
        0.23 * sine(2.08 * pitch * t - 5.1 * Math.log1p(t))) *
      Math.sin((Math.PI * t) / duration),
    0.25,
    0.42,
  );
}

function bell(at, pitch, gain, duration, pan = 0) {
  mix(
    at,
    duration,
    gain,
    pan,
    (t) =>
      (sine(pitch * t) +
        0.24 * sine(pitch * 2.012 * t) +
        0.1 * sine(pitch * 2.93 * t)) *
      Math.exp(-t * 5.2),
    0.009,
    0.08,
  );
}

function air(at, duration, gain, tone, rain = false) {
  let filtered = 0;
  let low = 0;
  mix(
    at,
    duration,
    gain,
    0,
    (t) => {
      const white = noise();
      filtered += (white - filtered) * (rain ? 0.28 : 0.044);
      low += (filtered - low) * 0.03;
      return (
        (rain
          ? filtered * 0.66 + (white - filtered) * 0.2
          : (filtered - low) * 0.47) *
          (0.84 + 0.16 * sine(0.37 * t)) +
        0.18 *
          (sine(tone * t) + 0.1 * sine(tone * 2.007 * t)) *
          (0.88 + 0.12 * sine(0.69 * t))
      );
    },
    0.36,
    0.67,
  );
}

air(0, 13, 0.13, 43);
air(12.35, 27.65, 0.105, 59.6);
air(40, 14.2, 0.084, 59.6);
air(shots.rain, 7.2, 0.17, 40, true);
air(shots.room, 14.2, 0.083, 49);
air(shots.firstRun, 14, 0.107, 42.5);
air(shots.return, 39, 0.098, 59.6);
air(cues.title, 10.7, 0.028, 50.8);

for (let t = 0.55; t < 7; t += 0.588)
  step(t, 0.13 + noise() * 0.028, -0.56 + t * 0.09, true);
for (const at of [7.2, 7.83, 8.43, 9, 12.05, 12.61, 13.2, 13.69])
  step(at, 0.15, -0.1, true);
mix(
  events.doorSlide,
  2.93,
  0.22,
  0.27,
  (t) => {
    const speed = Math.sin((Math.PI * t) / 2.93);
    return (
      speed *
      (0.34 * noise() +
        0.22 * sine(29 * t) +
        0.09 * sine(157 * t) * sine(8.1 * t))
    );
  },
  0.08,
  0.19,
);
metal(events.lamp, 0.2, 0.19);
for (let t = 14.12; t < 18; t += 0.54)
  step(t, 0.16 + noise() * 0.026, -0.44 + (t - 14) * 0.1);
scuff(events.grip - 0.19, 0.18, 0.09);
metal(events.grip, 0.16, 0.08);
breath(events.firstLift - 0.55, 0.32, 2.54);
undertone(events.firstLift, 5.7, 0.19, 53, -0.11);
scuff(30.22, 0.15, 0.09);
scuff(events.slip, 0.41, -0.07, 0.35);
metal(events.drop, 0.93, 0.04, true);
metal(events.drop + 0.126, 0.23, 0.2);
metal(events.drop + 0.256, 0.12, -0.16);
step(events.drop + 0.26, 0.29, -0.13);
breath(34.05, 0.28, 1.7);
breath(36.67, 0.16, 0.96);
undertone(events.shadowRises, 6.23, 0.23, 31.5, 0.27);
undertone(47.3, 6.2, 0.18, 35, 0.21);
step(events.shadowSteps + 0.78, 0.21, 0.25);
step(51.46, 0.13, -0.1);
step(52.22, 0.14, -0.25);
step(53.04, 0.16, -0.44);
for (let t = 54.1; t < 60.87; t += 0.641) {
  step(t, 0.17 + noise() * 0.024, 0.33 - (t - 54) * 0.085, true);
  scuff(t + 0.055, 0.13, 0.2, 0.13);
}
step(events.bench - 0.56, 0.13, -0.11);
scuff(events.bench, 0.32, -0.13, 0.54);
scuff(65.37, 0.12, 0.2);
scuff(67.1, 0.27, 0.15, 0.51);
for (const [index, at] of events.wrapPulls.entries()) {
  scuff(at - 0.1, 0.64 - index * 0.065, -0.16 + index * 0.1, 0.43);
  if (index === 3) scuff(at + 0.17, 0.22, 0.05);
}
for (let at = 75.18; at < 82; at += 0.43 - (at - 75) * 0.011) {
  step(at, 0.175 + noise() * 0.036, -0.19, true);
}
breath(77.42, 0.19, 0.81);
breath(79.74, 0.21, 0.98);
for (const i of [0, 2, 4, 6]) {
  for (const offset of [0.04, 0.38, 0.7])
    step(82 + i + offset, 0.22, -0.16, true);
}
scuff(83.25, 0.4, 0.1, 0.44);
for (const at of [85.04, 85.39, 85.72]) step(at, 0.25, 0.19, true);
breath(87.03, 0.35, 0.94);
for (const at of [89.6, 90.36, events.returnStep, 91.77, 92.5, 93.22, 94.09])
  step(at, 0.16, -0.34 + (at - 89) * 0.061);
undertone(91.32, 4.63, 0.14, 33.6, 0.3);
for (const at of events.breathing) breath(at - 0.16, 0.29, 1.01);
scuff(events.secondGrip, 0.48, 0.03);
metal(events.secondGrip + 0.08, 0.13, 0.08);
breath(events.secondLift - 0.3, 0.28, 2.3);
undertone(events.secondLift, 4.91, 0.11, 53.8, -0.12);
metal(107.33, 0.13);
scuff(109.05, 0.18, -0.1, 0.21);
breath(109.16, 0.21, 2.03);
bell(events.lockout, 423, 0.25, 0.92, -0.11);
bell(events.lockout + 0.135, 633, 0.2, 0.9, 0.16);
breath(112.27, 0.26, 1.08);
metal(events.setDown, 0.4);
scuff(events.setDown + 0.31, 0.25, -0.03, 0.31);
for (const at of [119.48, 120.08, 120.7, 121.36, 121.98, 122.54])
  step(at, 0.125, 0.11 + (at - 119) * 0.081);
scuff(events.chalk, 0.49, 0.32, 0.62);
scuff(events.chalk + 0.24, 0.27, 0.37, 0.42);
for (const [i, at] of cues.type.entries()) {
  scuff(at, 0.17, (i - 2) * 0.07, 0.13);
  bell(at, [273, 318, 364, 421, 483][i], 0.079, 0.31, (i - 2) * 0.09);
}
scuff(cues.underline + 0.08, 0.25, -0.08, 0.72);
bell(cues.whiteLine, 337, 0.1, 0.78, -0.15);
bell(cues.violetLine, 508, 0.085, 0.94, 0.18);

const wav = Buffer.alloc(44 + total * 4);
wav.write("RIFF", 0);
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(total * 4, 40);
let peak = 0;
for (let i = 0; i < total; i++) {
  const ending = limit((end - i / rate - 0.033) / 2.2);
  const l = Math.tanh(left[i] * ending * 0.97);
  const r = Math.tanh(right[i] * ending * 0.97);
  peak = Math.max(peak, Math.abs(l), Math.abs(r));
  wav.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
  wav.writeInt16LE(Math.round(r * 32767), 46 + i * 4);
}
writeFileSync(new URL("../public/again-film-sfx.wav", import.meta.url), wav);
console.log(
  `Wrote ${end}s of stereo PCM. Peak ${(20 * Math.log10(peak)).toFixed(1)} dBFS.`,
);
