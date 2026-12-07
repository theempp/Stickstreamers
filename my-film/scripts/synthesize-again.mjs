import { writeFileSync } from "node:fs";
import { readFileSync } from "node:fs";

const cues = JSON.parse(
  readFileSync(new URL("../src/again-cues.json", import.meta.url), "utf8"),
);
const sampleRate = 48000;
const fps = 30;
const samples = new Float32Array(sampleRate * 10);
const sin = (cycles) => Math.sin(2 * Math.PI * cycles);
let seed = 28193;
const noise = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
};

function mix(frame, duration, volume, sound, attack = 0.004) {
  const start = Math.round((frame / fps) * sampleRate);
  const length = Math.round(duration * sampleRate);
  for (let i = 0; i < length && start + i < samples.length; i++) {
    const t = i / sampleRate;
    const envelope = Math.min(
      1,
      t / attack,
      (length - i) / (0.035 * sampleRate),
    );
    samples[start + i] += envelope * volume * sound(t);
  }
}

function metal(frame, volume) {
  mix(frame, 0.55, volume, (t) => {
    const thud = sin(49 * t + 3 * (1 - Math.exp(-20 * t))) * Math.exp(-13 * t);
    const ring =
      (sin(385 * t) + 0.39 * sin(917 * t) + 0.2 * sin(1477 * t)) *
      Math.exp(-18 * t);
    return 0.65 * thud + 0.28 * ring + 0.2 * noise() * Math.exp(-52 * t);
  });
}

function cloth(frame, volume) {
  let filtered = 0;
  mix(
    frame,
    0.26,
    volume,
    (t) => {
      filtered += (noise() - filtered) * 0.25;
      return filtered * (0.62 + 0.38 * sin(37 * t)) * Math.exp(-8 * t);
    },
    0.016,
  );
}

function tone(frame, frequency, volume, duration = 0.45) {
  mix(
    frame,
    duration,
    volume,
    (t) =>
      (sin(frequency * t) + 0.22 * sin(frequency * 2.01 * t)) *
      Math.exp(-7 * t),
  );
}

mix(
  0,
  10,
  0.025,
  (t) => {
    const fade = Math.min(1, Math.max(0, (9.85 - t) / 2.25));
    return (
      fade * (sin(59 * t) + 0.27 * sin(118 * t)) * (0.86 + 0.14 * sin(2.1 * t))
    );
  },
  0.16,
);
cloth(cues.grip, 0.28);
mix(
  cues.strain,
  1.1,
  0.095,
  (t) =>
    (sin(89 * t + 8 * t * t) + 0.23 * sin(191 * t)) *
    Math.sin((Math.PI * t) / 1.1),
  0.11,
);
metal(cues.drop, 0.76);
mix(
  cues.shadow,
  0.93,
  0.18,
  (t) =>
    (sin(44 * t + 2 * Math.log(1 + t)) + 0.3 * sin(81 * t)) *
    Math.sin((Math.PI * t) / 0.93),
  0.11,
);
cloth(cues.wrap + 7, 0.58);
cloth(cues.wrap + 14, 0.46);
metal(cues.wrap + 19, 0.12);
cloth(cues.retry, 0.33);
tone(cues.rep, 493, 0.23);
tone(cues.rep + 3, 739, 0.17);
metal(cues.setDown, 0.29);
for (const [index, frame] of cues.titleLetters.entries()) {
  tone(frame, 270 + index * 24, 0.09, 0.105);
}
tone(cues.endAccent, 618, 0.09, 0.66);

// Write a mono 16-bit PCM WAV for Remotion and keep transient headroom.
const wav = Buffer.alloc(44 + samples.length * 2);
wav.write("RIFF", 0);
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(samples.length * 2, 40);
for (const [i, sample] of samples.entries()) {
  wav.writeInt16LE(Math.round(Math.tanh(sample) * 32767), 44 + i * 2);
}
writeFileSync(new URL("../public/again-sfx.wav", import.meta.url), wav);
