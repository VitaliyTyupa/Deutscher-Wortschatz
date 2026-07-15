import fs from "node:fs";
import path from "node:path";
import { ROOT, readJson, totalFrequency, germanDisplay } from "./lib.mjs";

const vocabulary = readJson("data/vocabulary.json");
const topicConfig = readJson("config/topics.json");
const topicsById = new Map(topicConfig.topics.map((topic) => [topic.id, topic]));
const groups = new Map();

for (const entry of vocabulary.entries) {
  if (!groups.has(entry.topic)) groups.set(entry.topic, new Map());
  const clusters = groups.get(entry.topic);
  if (!clusters.has(entry.cluster)) clusters.set(entry.cluster, []);
  clusters.get(entry.cluster).push(entry);
}

const orderedTopicIds = [...groups.keys()].sort((a, b) =>
  (topicsById.get(a)?.order ?? 9999) - (topicsById.get(b)?.order ?? 9999) || a.localeCompare(b, "de")
);
const lines = [
  "# Persönliches Deutsch–Ukrainisches Wörterbuch",
  "",
  "> Автоматично згенеровано з `data/vocabulary.json`. Не редагувати вручну.",
  ""
];
if (orderedTopicIds.length === 0) lines.push("_Словник поки що порожній._", "");

for (const topicId of orderedTopicIds) {
  const topic = topicsById.get(topicId);
  lines.push(`# ${topic?.titleDe ?? topicId}`, "", `_${topic?.titleUk ?? ""}_`, "");
  const clusters = groups.get(topicId);
  const orderedClusters = [...clusters.entries()].sort(([, a], [, b]) =>
    b.reduce((sum, entry) => sum + totalFrequency(entry), 0) -
    a.reduce((sum, entry) => sum + totalFrequency(entry), 0)
  );
  for (const [cluster, entries] of orderedClusters) {
    lines.push(`## ${cluster}`, "");
    entries.sort((a, b) => totalFrequency(b) - totalFrequency(a) || a.lemma.localeCompare(b.lemma, "de"));
    for (const entry of entries) {
      const reviewMark = entry.status === "review" ? " ⚠️" : "";
      lines.push(`- **${germanDisplay(entry)}** -- ${entry.translationsUk.join("; ")}${reviewMark}`);
    }
    lines.push("");
  }
}

fs.writeFileSync(path.join(ROOT, "dictionary/dictionary.md"), `${lines.join("\n").trim()}\n`, "utf8");
console.log(`Generated dictionary/dictionary.md with ${vocabulary.entries.length} entries.`);
