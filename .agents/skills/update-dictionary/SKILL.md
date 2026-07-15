---
name: update-dictionary
description: Import or reprocess a German source text, extract useful B1–C2 German vocabulary, merge it into the German–Ukrainian dictionary, recount frequencies, validate data and regenerate the Markdown dictionary. Use for vocabulary, transcript, article, meeting, PDF, ODT or source-import tasks. Do not use for general application feature development.
---

# Update dictionary

## Inputs

The user should provide a source ID already registered in `data/sources.json`, or ask you to register a normalized text source first.

## Procedure

1. Read `AGENTS.md`.
2. Read `docs/LEXICOGRAPHY_RULES.md` and `docs/DATA_MODEL.md`.
3. Locate the requested source in `data/sources.json`.
4. Read the complete `textPath`, not only a sample.
5. Inspect `data/vocabulary.json` before extracting new entries.
6. Build a candidate list from the source:
   - useful B1–C2 vocabulary;
   - specialist and workplace terminology;
   - productive verbs and verb-preposition combinations;
   - abstract nouns;
   - useful fixed expressions and collocations.
7. Remove:
   - obvious A1–A2 vocabulary;
   - names, timestamps and transcription noise;
   - transparent one-off compounds with no learning value;
   - duplicates and mere inflected variants.
8. Normalize each candidate using the lexicography rules.
9. Search existing entries by exact lemma, spelling variant, reflexive form, synonym cluster and singular/plural relation.
10. Update existing entries when possible. Create a new stable ID only for a genuinely new lexical unit.
11. Populate `surfaceForms` with forms observed in the source. Do not add unrelated theoretical forms solely to increase counts.
12. Add or refine `topic` and `cluster`. Keep close synonyms together.
13. Use `status: review` when article, verb forms, auxiliary, reflexivity, government, translation or interpretation remains uncertain.
14. Run `npm run check`.
15. Inspect `dictionary/dictionary.md` for exact separator ` -- `, correct grouping, frequency order, verb display and duplicates.
16. Fix all validation errors before finishing.
17. Report counts of new, updated, merged and review entries.

## Constraints

- Never hand-edit generated frequency values.
- Never hand-edit `dictionary/dictionary.md`.
- Never remove a previous source count without evidence.
- Never mark uncertain content as approved.
- Never display CEFR levels in the dictionary.
- Do not add code dependencies for a vocabulary import.
