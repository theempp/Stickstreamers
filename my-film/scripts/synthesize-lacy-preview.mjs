import { mkdirSync, writeFileSync } from "node:fs";

const rate = 48_000;
const frames = rate * 10;
const tail = new Float64Array(frames);
const tau = Math.PI * 2;
let seed = 45327;
const noise = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
};
const envelope = (time, attack, release) =>
  (1 - Math.exp(-time / attack)) * Math.exp(-time / release);

function add(start, duration, signal) {
  let filtered = 0;
  let last = 0;
  for (let i = 0; i < duration * rate; i++) {
    const time = i / rate;
    const sample = noise();
    filtered = filtered * 0.89 + sample * 0.11;
    const difference = filtered - last;
    last = filtered;
    tail[Math.round(start * rate) + i] += signal(time, filtered, difference);
  }
}

// Soft score under the turnaround, an arena-like bed and three courtside effects.
for (const [start, pitch, gain] of [
  [0.1, 130.81, 0.041],
  [0.28, 196, 0.023],
  [0.57, 220, 0.031],
  [2.17, 164.81, 0.023],
]) {
  add(
    start,
    1.4,
    (t) =>
      envelope(t, 0.012, 0.26) *
      gain *
      (Math.sin(tau * pitch * t) + 0.18 * Math.sin(tau * pitch * 3 * t)),
  );
}
add(3.4, 6.6, (t, air) => {
  const fade = Math.min(1, 4 * t, 2 * (6.6 - t));
  return (
    fade *
    (0.025 + 0.02 * Math.min(1, Math.max(0, (t - 1.6) * 2))) *
    (2.1 * air + 0.32 * Math.sin(tau * 54 * t) + 0.17 * Math.sin(tau * 87 * t))
  );
});
add(3.41, 0.45, (t, air) => 0.17 * air * envelope(t, 0.024, 0.08));
add(
  5,
  0.52,
  (t, air, hiss) =>
    envelope(t, 0.013, 0.115) *
    (0.32 * air + 1.2 * hiss + 0.045 * Math.sin(tau * (181 - 116 * t) * t)),
);
add(
  5.43,
  0.37,
  (t, air) =>
    envelope(t, 0.011, 0.055) *
    (0.12 * air + 0.052 * Math.sin(tau * (435 - 610 * t) * t)),
);
for (const [start, pitch, gain] of [
  [5.93, 196, 0.04],
  [6.08, 261.63, 0.056],
  [6.24, 329.63, 0.045],
  [6.38, 392, 0.03],
]) {
  add(
    start,
    1.5,
    (t) =>
      envelope(t, 0.018, 0.33) *
      gain *
      (Math.sin(tau * pitch * t) + 0.15 * Math.sin(tau * pitch * 2 * t)),
  );
}

const wave = Buffer.alloc(44 + frames * 4);
wave.write("RIFF", 0);
wave.writeUInt32LE(wave.length - 8, 4);
wave.write("WAVEfmt ", 8);
wave.writeUInt32LE(16, 16);
wave.writeUInt16LE(1, 20);
wave.writeUInt16LE(2, 22);
wave.writeUInt32LE(rate, 24);
wave.writeUInt32LE(rate * 4, 28);
wave.writeUInt16LE(4, 32);
wave.writeUInt16LE(16, 34);
wave.write("data", 36);
wave.writeUInt32LE(frames * 4, 40);

for (let i = 0; i < frames; i++) {
  const delayed = tail[Math.max(0, i - 606)] * 0.23;
  wave.writeInt16LE(Math.round((tail[i] + delayed * 0.66) * 32767), 44 + i * 4);
  wave.writeInt16LE(Math.round((tail[i] * 0.93 + delayed) * 32767), 46 + i * 4);
}

const output = new URL("../public/behind-the-stream/", import.meta.url);
mkdirSync(output, { recursive: true });
writeFileSync(new URL("lacy-preview-v01.wav", output), wave);
