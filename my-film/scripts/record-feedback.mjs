import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function hasText(record, fields) {
  return fields.every(
    (field) => typeof record?.[field] === "string" && record[field].trim(),
  );
}

async function main() {
  const input = process.argv[2];
  if (!input) throw new Error("Usage: npm run feedback -- path/to/record.json");

  const record = JSON.parse(await readFile(input, "utf8"));
  if (!hasText(record, ["id", "episode"]) ||
      !slug.test(record.id) || !slug.test(record.episode)) {
    throw new Error("id and episode must be lowercase slugs.");
  }

  let folder;
  switch (record.kind) {
    case "review":
      if (!hasText(record, ["version"]) ||
          !Array.isArray(record.notes) || record.notes.length === 0 ||
          !record.notes.every((note) => hasText(note, ["origin", "feedback", "action"]))) {
        throw new Error("A review needs a version and notes with origin, feedback, and action.");
      }
      folder = `episodes/${record.episode}/reviews/`;
      break;
    case "experiment":
      if (!hasText(record, ["baseline", "change", "result"])) {
        throw new Error("An experiment needs a baseline, change, and result.");
      }
      folder = "experiments/";
      break;
    default:
      throw new Error("kind must be review or experiment.");
  }

  const directory = new URL(`../workflow/${folder}`, import.meta.url);
  const destination = new URL(`${record.id}.json`, directory);
  await mkdir(directory, { recursive: true });
  await writeFile(destination, `${JSON.stringify(record, null, 2)}\n`, { flag: "wx" });
  console.log(fileURLToPath(destination));
}

main().catch((error) => {
  console.error(error.code === "EEXIST" ? "That record ID already exists." : error.message);
  process.exitCode = 1;
});
