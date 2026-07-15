import fs from "node:fs";
import path from "node:path";
import { ROOT, readJson } from "./lib.mjs";

const vocabulary = readJson("data/vocabulary.json");
const registry = readJson("data/sources.json");
const topicConfig = readJson("config/topics.json");
const errors = [];
const warnings = [];
const ids = new Set();
const canonicalKeys = new Map();
const sourceIds = new Set(registry.sources.map((source) => source.id));
const topicIds = new Set(topicConfig.topics.map((topic) => topic.id));
const validParts = new Set(["noun", "verb", "adjective", "adverb", "phrase", "other"]);
const validArticles = new Set(["der", "die", "das"]);
const validStatuses = new Set(["approved", "review"]);

function requireString(entry, field) {
  if (typeof entry[field] !== "string" || !entry[field].trim()) {
    errors.push(`${entry.id ?? "<missing-id>"}: missing non-empty ${field}`);
  }
}

for (const source of registry.sources) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(source.id)) errors.push(`Invalid source id: ${source.id}`);
  if (!source.textPath || !fs.existsSync(path.join(ROOT, source.textPath))) {
    errors.push(`${source.id}: missing source text ${source.textPath}`);
  }
}

for (const entry of vocabulary.entries) {
  for (const field of ["id", "lemma", "partOfSpeech", "topic", "cluster", "status"]) requireString(entry, field);
  if (ids.has(entry.id)) errors.push(`Duplicate id: ${entry.id}`);
  ids.add(entry.id);
  if (!validParts.has(entry.partOfSpeech)) errors.push(`${entry.id}: invalid partOfSpeech ${entry.partOfSpeech}`);

  const canonicalKey = `${entry.partOfSpeech}:${entry.lemma.trim().toLocaleLowerCase("de")}`;
  if (canonicalKeys.has(canonicalKey)) errors.push(`${entry.id}: duplicate lemma of ${canonicalKeys.get(canonicalKey)}`);
  else canonicalKeys.set(canonicalKey, entry.id);

  if (!Array.isArray(entry.translationsUk) || entry.translationsUk.length === 0) {
    errors.push(`${entry.id}: translationsUk must be a non-empty array`);
  }
  if (!Array.isArray(entry.surfaceForms) || entry.surfaceForms.length === 0) {
    errors.push(`${entry.id}: surfaceForms must be a non-empty array`);
  }
  if (!topicIds.has(entry.topic)) errors.push(`${entry.id}: unknown topic ${entry.topic}`);
  if (!validStatuses.has(entry.status)) errors.push(`${entry.id}: invalid status ${entry.status}`);
  if (entry.partOfSpeech === "noun" && !validArticles.has(entry.article)) {
    errors.push(`${entry.id}: noun requires article der/die/das`);
  }
  if (entry.partOfSpeech === "verb") {
    if (!entry.forms?.preterite || !entry.forms?.perfect) {
      errors.push(`${entry.id}: verb requires forms.preterite and forms.perfect`);
    } else if (!/^(hat|ist)\b/.test(entry.forms.perfect)) {
      errors.push(`${entry.id}: perfect must begin with hat or ist`);
    }
  }
  for (const [sourceId, count] of Object.entries(entry.sourceCounts ?? {})) {
    if (!sourceIds.has(sourceId)) errors.push(`${entry.id}: unknown source count ${sourceId}`);
    if (!Number.isInteger(count) || count < 0) errors.push(`${entry.id}: invalid count for ${sourceId}`);
  }
  if (entry.status === "review") warnings.push(`${entry.id}: requires review`);
}

if (errors.length) {
  console.error("Validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Validated ${vocabulary.entries.length} vocabulary entries and ${registry.sources.length} sources.`);
if (warnings.length) {
  console.warn("Warnings:");
  for (const warning of warnings) console.warn(`- ${warning}`);
}
