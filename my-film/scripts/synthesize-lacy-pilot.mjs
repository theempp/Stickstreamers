import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const publicDir = new URL("../public/behind-the-stream/", import.meta.url);
const outputDir = new URL("../out/behind-the-stream/pilot/", import.meta.url);
const edit = JSON.parse(
  readFileSync(
    new URL("../src/behind-the-stream/pilot-timeline.json", import.meta.url),
    "utf8",
  ),
);
mkdirSync(outputDir, { recursive: true });
mkdirSync(publicDir, { recursive: true });

const sampleRate = 48000;
const samples = Math.round(sampleRate * edit.duration);
const channels = [new Float32Array(samples), new Float32Array(samples)];
const tau = 2 * Math.PI;
let noiseState = 224188;
const sin = (cycles) => Math.sin(tau * cycles);
function noise() {
  noiseState = (Math.imul(noiseState, 1664525) + 1013904223) >>> 0;
  return noiseState / 0x80000000 - 1;
}
const clamp = (value) => Math.max(0, Math.min(1, value));
const env = (time, duration, attack = 0.02, release = 0.16) =>
  clamp(time / attack) * clamp((duration - time) / release);
function layer(start, duration, volume, pan, signal) {
  const offset = Math.round(start * sampleRate);
  const length = Math.min(Math.round(duration * sampleRate), samples - offset);
  const left = Math.sqrt((1 - pan) / 2) * volume;
  const right = Math.sqrt((1 + pan) / 2) * volume;
  for (let i = 0; i < length; i++) {
    const time = i / sampleRate;
    const value = signal(time, i);
    channels[0][offset + i] += value * left;
    channels[1][offset + i] += value * right;
  }
}
function arena(start, duration, volume, cheer = false) {
  for (const pan of [-0.86, -0.35, 0.43, 0.86]) {
    let floor = 0;
    let upper = 0;
    const drift = 0.73 + 0.27 * noise();
    layer(start, duration, volume, pan, (t) => {
      const value = noise();
      floor = 0.985 * floor + 0.015 * value;
      upper = 0.865 * upper + 0.135 * value;
      const movement =
        0.56 + 0.16 * sin(t * 1.07 + pan) + 0.21 * sin(t * drift + 0.2);
      return (
        env(t, duration, cheer ? 0.65 : 0.6, cheer ? 1.5 : 1.2) *
        (floor * 2.05 +
          upper * (cheer ? 0.9 : 0.4) +
          (cheer ? sin(t * 322 + sin(t * 1.8) * 0.32) * 0.019 : 0)) *
        movement
      );
    });
  }
}
function dribble(when, volume, pan) {
  for (const [delay, gain, position] of [
    [0, 1, pan],
    [0.102, 0.18, -pan],
    [0.212, 0.083, -pan],
  ]) {
    layer(
      when + delay,
      0.36,
      volume * gain,
      position,
      (t) =>
        env(t, 0.36, 0.003, 0.11) *
        (0.88 *
          sin(t * 86 + (1 - Math.exp(-29 * t)) * 1.8) *
          Math.exp(-19 * t) +
          0.28 * sin(t * 178) * Math.exp(-40 * t) +
          noise() * Math.exp(-69 * t) * 0.28),
    );
  }
}
function squeak(when, duration, pan) {
  layer(
    when,
    duration,
    0.106,
    pan,
    (t) =>
      env(t, duration, 0.025, 0.095) *
      (0.63 * sin(532 * t + 743 * t * t + 0.6 * sin(t * 38)) +
        0.12 * sin(t * 1355) +
        0.22 * noise()) *
      (0.58 + 0.42 * sin(t * 32) ** 2),
  );
}
function air(when, duration, volume, pan) {
  let body = 0;
  layer(when, duration, volume, pan, (t) => {
    const input = noise();
    body = 0.9 * body + 0.1 * input;
    return (
      env(t, duration, duration * 0.43, duration * 0.43) *
      (body * 0.9 + (input - body) * 0.09) *
      (0.67 + 0.33 * sin(t * 4.3))
    );
  });
}
function net(when, volume) {
  let yarn = 0;
  layer(when, 0.53, volume, 0.23, (t) => {
    const value = noise();
    yarn = 0.82 * yarn + 0.18 * value;
    const transient =
      Math.exp(-45 * Math.abs(t - 0.058)) +
      0.5 * Math.exp(-29 * Math.abs(t - 0.13));
    return (
      env(t, 0.53, 0.014, 0.16) *
      ((value - yarn * 0.7) * (0.33 * transient + 0.055) +
        0.35 * sin(165 * t + t * t * 160) * Math.exp(-31 * t))
    );
  });
  air(when + 0.066, 0.56, 0.105, -0.2);
}
function note(when, duration, hz, volume, pan) {
  layer(
    when,
    duration,
    volume,
    pan,
    (t) =>
      env(t, duration, 0.065, duration * 0.72) *
      (sin(hz * t + 0.2 * sin(2.83 * t)) * 0.73 +
        0.19 * sin(hz * 2.006 * t) +
        0.08 * sin(hz * 3.021 * t)) *
      (0.85 + 0.15 * sin(t * 2.6)),
  );
}

arena(0, 24.6, 0.24);
arena(26.41, 9.85, 0.39, true);
arena(38.9, 25.7, 0.22);
arena(46.7, 13.9, 0.25, true);
dribble(0.18, 0.24, -0.25);
dribble(6.95, 0.31, -0.29);
dribble(7.55, 0.25, -0.32);
dribble(8.12, 0.24, -0.27);
dribble(8.61, 0.15, -0.15);
dribble(27.6, 0.18, 0.44);
dribble(28.17, 0.1, 0.48);
for (const [when, pan] of [
  [12.35, -0.31],
  [13.04, -0.23],
  [29.04, 0.12],
  [30.56, -0.14],
  [41.7, -0.26],
  [47.38, 0.12],
]) {
  squeak(when, 0.27, pan);
}
air(12.91, 1.18, 0.24, -0.23);
air(16.6, 2.4, 0.26, 0.2);
air(22.36, 3.59, 0.28, 0.32);
net(26.08, 0.68);
air(39.3, 0.67, 0.26, -0.13);
net(40.66, 0.51);
net(44.65, 0.23);

for (const [when, duration, pan] of [
  [36.2, 0.51, -0.2],
  [37.03, 0.81, 0.08],
  [38.09, 0.62, 0.28],
]) {
  let grain = 0;
  layer(when, duration, 0.14, pan, (t) => {
    const value = noise();
    grain = 0.74 * grain + 0.26 * value;
    return (
      env(t, duration, 0.04, 0.12) *
      (value - grain) *
      (0.35 + 0.65 * sin(t * 67) ** 2)
    );
  });
}
for (const [when, duration, pitch, volume, pan] of [
  [2.97, 1.7, 98, 0.095, -0.43],
  [3.32, 1.7, 146.83, 0.077, 0.34],
  [3.79, 2.1, 196, 0.064, 0.2],
  [9.24, 1.7, 73.42, 0.058, -0.36],
  [12.16, 2.7, 82.41, 0.082, 0.33],
  [15.45, 2.7, 92.5, 0.064, -0.12],
  [19.12, 2.8, 98, 0.08, 0.21],
  [22.5, 3.47, 110, 0.065, -0.34],
  [23.38, 1.98, 146.83, 0.054, 0.32],
  [26.33, 2.7, 98, 0.098, -0.31],
  [27.17, 3.4, 146.83, 0.088, 0.18],
  [28.51, 3.5, 196, 0.091, 0.19],
  [30.87, 2.3, 220, 0.071, -0.15],
  [32.28, 4.0, 293.66, 0.065, 0.33],
  [35.09, 1.15, 196, 0.049, 0.08],
  [42.74, 2.1, 146.83, 0.069, -0.2],
  [47.54, 2.35, 196, 0.079, 0.29],
  [49.22, 3.3, 220, 0.072, -0.29],
  [51.16, 4.6, 293.66, 0.067, 0.22],
  [53.38, 2.4, 220, 0.061, -0.16],
  [55.82, 4.1, 146.83, 0.081, 0.19],
  [57.22, 4.7, 196, 0.071, -0.27],
  [60.94, 4.9, 98, 0.084, -0.33],
  [61.28, 4.5, 146.83, 0.064, 0.33],
  [61.81, 3.8, 196, 0.059, -0.12],
])
  note(when, duration, pitch, volume, pan);

const bytes = Buffer.alloc(44 + samples * 4);
bytes.write("RIFF", 0);
bytes.writeUInt32LE(bytes.length - 8, 4);
bytes.write("WAVEfmt ", 8);
bytes.writeUInt32LE(16, 16);
bytes.writeUInt16LE(1, 20);
bytes.writeUInt16LE(2, 22);
bytes.writeUInt32LE(sampleRate, 24);
bytes.writeUInt32LE(sampleRate * 4, 28);
bytes.writeUInt16LE(4, 32);
bytes.writeUInt16LE(16, 34);
bytes.write("data", 36);
bytes.writeUInt32LE(samples * 4, 40);
let peak = 0;
for (let i = 0; i < samples; i++) {
  const time = i / sampleRate;
  for (let channel = 0; channel < channels.length; channel++) {
    const v =
      Math.tanh(1.31 * channels[channel][i]) *
      1.52 *
      env(time, edit.duration, 0.025, 0.27);
    peak = Math.max(peak, Math.abs(v));
    bytes.writeInt16LE(Math.round(v * 32767), 44 + i * 4 + channel * 2);
  }
}
writeFileSync(new URL("lacy-pilot-sound-design.wav", publicDir), bytes);

function stamp(ms, sep) {
  const hour = Math.floor(ms / 3600000);
  const minute = Math.floor((ms % 3600000) / 60000);
  const second = Math.floor((ms % 60000) / 1000);
  const fraction = (ms % 1000).toString().padStart(3, "0");
  return (
    [hour, minute, second].map((v) => v.toString().padStart(2, "0")).join(":") +
    sep +
    fraction
  );
}
function captions(separator, numbered) {
  return edit.soundCaptions
    .map(({ text, startMs, endMs }, i) =>
      [
        ...(numbered ? [String(i + 1)] : []),
        stamp(startMs, separator) + " --> " + stamp(endMs, separator),
        text,
        "",
      ].join("\n"),
    )
    .join("\n");
}
writeFileSync(
  new URL("lacy-pilot-sound-captions.srt", outputDir),
  captions(",", true),
);
writeFileSync(
  new URL("lacy-pilot-sound-captions.vtt", outputDir),
  "WEBVTT\n\n" + captions(".", false),
);
console.log(
  "Wrote 48 kHz stereo sound design and 8 timed sound captions. Sample peak " +
    (20 * Math.log10(peak)).toFixed(1) +
    " dBFS.",
);
