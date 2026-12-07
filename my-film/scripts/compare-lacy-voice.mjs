import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [alignedDryTake, outputDirectory] = process.argv.slice(2);
if (!alignedDryTake || !outputDirectory) {
  throw new Error(
    "Pass a dry voice track aligned to the 66-second edit and an existing output directory.",
  );
}
const dry = resolve(alignedDryTake);
const output = resolve(outputDirectory);
const bed = fileURLToPath(
  new URL(
    "../public/behind-the-stream/lacy-pilot-sound-design.wav",
    import.meta.url,
  ),
);
const working = mkdtempSync(join(tmpdir(), "bts-lacy-voice-"));
const cleanVoice = join(working, "clean-voice.wav");
const treatedVoice = join(working, "treated-voice.wav");
const cleanMix = join(working, "clean-mix.wav");
const treatedMix = join(working, "treated-mix.wav");

const base = ["-hide_banner", "-nostdin", "-y"];
const treatment = [
  "highpass=f=68",
  "equalizer=f=230:t=q:w=1.05:g=-1.6",
  "equalizer=f=3100:t=q:w=1.15:g=1.1",
  "acompressor=threshold=0.125:ratio=1.7:attack=18:release=105:makeup=1",
  "deesser=i=0.24:m=0.22:f=0.52",
].join(",");
function run(args, loglevel = "error") {
  return execFileSync("ffmpeg", [...base, "-loglevel", loglevel, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
}
function durationOf(path) {
  const raw = JSON.parse(
    execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-select_streams",
        "a:0",
        "-show_entries",
        "format=duration",
        "-of",
        "json",
        path,
      ],
      { encoding: "utf8" },
    ),
  );
  return Number(raw.format.duration);
}
function loudness(path) {
  const result = measure(path).match(/\{\s*"input_i"[\s\S]*?\}/);
  if (!result) throw new Error("Could not measure " + path);
  const { input_i, input_tp } = JSON.parse(result[0]);
  const integrated = Number(input_i);
  const peak = Number(input_tp);
  if (!Number.isFinite(integrated) || !Number.isFinite(peak)) {
    throw new Error("No measurable audio in " + path);
  }
  return { integrated, peak };
}
function measure(path) {
  const r = spawnSync(
    "ffmpeg",
    [
      ...base,
      "-i",
      path,
      "-af",
      "loudnorm=print_format=json",
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" },
  );
  if (r.status !== 0)
    throw new Error(r.stderr || r.error?.message || "FFmpeg failed");
  return r.stderr;
}
function mix(voice, destination, target) {
  const gain = target - loudness(voice).integrated;
  run([
    "-i",
    voice,
    "-i",
    bed,
    "-filter_complex",
    "[0:a]volume=" +
      gain.toFixed(3) +
      "dB[voice];[1:a]volume=-8dB[bed];[voice][bed]amix=inputs=2:duration=longest:normalize=0",
    "-c:a",
    "pcm_f32le",
    destination,
  ]);
}
try {
  const duration = durationOf(bed);
  const dryDuration = durationOf(dry);
  if (!Number.isFinite(dryDuration) || dryDuration > duration + 0.025) {
    throw new Error("The aligned dry take must end within the picture.");
  }
  for (const [filter, path] of [
    ["anull", cleanVoice],
    [treatment, treatedVoice],
  ]) {
    run([
      "-i",
      dry,
      "-af",
      filter + ",apad",
      "-t",
      String(duration),
      "-ar",
      "48000",
      "-ac",
      "2",
      "-c:a",
      "pcm_f32le",
      path,
    ]);
  }
  const targetVoice = -18;
  mix(cleanVoice, cleanMix, targetVoice);
  mix(treatedVoice, treatedMix, targetVoice);
  const choices = [
    ["clean", cleanMix],
    ["treated", treatedMix],
  ];
  const results = choices.map(([name, path]) => ({
    name,
    path,
    ...loudness(path),
  }));
  const target = Math.min(
    -16,
    ...results.map((result) => result.integrated - result.peak - 1.6),
  );
  for (const result of results) {
    const destination = join(output, "lacy-voice-" + result.name + ".wav");
    run([
      "-i",
      result.path,
      "-af",
      "volume=" + (target - result.integrated).toFixed(3) + "dB",
      "-c:a",
      "pcm_s24le",
      destination,
    ]);
    console.log(result.name, loudness(destination));
  }
} finally {
  rmSync(working, { recursive: true, force: true });
}
