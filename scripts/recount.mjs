import fs from "node:fs";
import path from "node:path";
import { ROOT, readJson, writeJson, countUnicodePhrase } from "./lib.mjs";

const vocabulary = readJson("data/vocabulary.json");
const registry = readJson("data/sources.json");
const sourceTexts = new Map();

for (const source of registry.sources) {
  const absolutePath = path.join(ROOT, source.textPath);
  if (!fs.existsSync(absolutePath)) {
    console.error(`Missing source text: ${source.textPath}`);
    process.exit(1);
  }
  sourceTexts.set(source.id, fs.readFileSync(absolutePath, "utf8"));
}

for (const entry of vocabulary.entries) {
  const counts = {};
  const forms = [...new Set((entry.surfaceForms ?? []).map((form) => form.trim()).filter(Boolean))];
  for (const source of registry.sources) {
    const manual = entry.manualSourceCounts?.[source.id];
    counts[source.id] = manual !== undefined
      ? Number(manual)
      : forms.reduce((sum, form) => sum + countUnicodePhrase(sourceTexts.get(source.id), form), 0);
  }
  entry.sourceCounts = counts;
}

writeJson("data/vocabulary.json", vocabulary);
console.log(`Recounted ${vocabulary.entries.length} entries across ${registry.sources.length} sources.`);
