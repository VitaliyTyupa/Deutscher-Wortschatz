import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8"));
}

export function writeJson(relativePath, value) {
  fs.writeFileSync(path.join(ROOT, relativePath), `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export function totalFrequency(entry) {
  return Object.values(entry.sourceCounts ?? {}).reduce((sum, value) => sum + Number(value || 0), 0);
}

export function germanDisplay(entry) {
  if (entry.partOfSpeech === "noun") {
    const plural = entry.plural ? `, Plural: ${entry.plural}` : "";
    return `${entry.article} ${entry.lemma}${plural}`;
  }
  if (entry.partOfSpeech === "verb") {
    return `${entry.lemma}, ${entry.forms.preterite}, ${entry.forms.perfect}`;
  }
  return entry.lemma;
}

export function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function countUnicodePhrase(text, phrase) {
  if (!phrase.trim()) return 0;
  const escaped = escapeRegex(phrase.trim()).replace(/\s+/g, "\\s+");
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`, "giu");
  return [...text.matchAll(pattern)].length;
}
