import fs from "node:fs";
import path from "node:path";
import { ROOT, readJson, writeJson } from "./lib.mjs";

function parseArgs(args) {
  const result = {};
  for (let i = 0; i < args.length; i += 1) {
    if (!args[i].startsWith("--")) continue;
    result[args[i].slice(2)] = args[i + 1];
    i += 1;
  }
  return result;
}

const args = parseArgs(process.argv.slice(2));
const missing = ["id", "title", "date", "text"].filter((key) => !args[key]);
if (missing.length) {
  console.error(`Missing arguments: ${missing.join(", ")}`);
  process.exit(1);
}
if (!/^[a-z0-9][a-z0-9-]*$/.test(args.id)) {
  console.error("Source id must contain lowercase ASCII letters, digits and hyphens.");
  process.exit(1);
}
if (!fs.existsSync(path.join(ROOT, args.text))) {
  console.error(`Text file does not exist: ${args.text}`);
  process.exit(1);
}

const registry = readJson("data/sources.json");
if (registry.sources.some((source) => source.id === args.id)) {
  console.error(`Source already exists: ${args.id}`);
  process.exit(1);
}
registry.sources.push({
  id: args.id,
  title: args.title,
  date: args.date,
  textPath: args.text,
  originalPath: args.original ?? "",
  notes: args.notes ?? ""
});
registry.sources.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
writeJson("data/sources.json", registry);
console.log(`Added source: ${args.id}`);
