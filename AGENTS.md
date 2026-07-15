# Repository instructions for Codex

## Project goal

Maintain a personal German–Ukrainian vocabulary database derived from the user's real German source materials.

The useful output is `dictionary/dictionary.md`. The source of truth is `data/vocabulary.json`.

## Read before editing

For every vocabulary task, read:

1. `docs/LEXICOGRAPHY_RULES.md`
2. `docs/DATA_MODEL.md`
3. `data/sources.json`
4. the relevant normalized source file under `sources/`
5. `.agents/skills/update-dictionary/SKILL.md` when importing or updating vocabulary

## Non-negotiable language rules

- Extract useful vocabulary approximately from B1 through C2.
- Exclude obvious A1–A2 everyday words unless they occur in a fixed expression whose meaning is not obvious.
- Never print or store a CEFR level. CEFR is only an internal selection criterion.
- Keep relevant specialist, workplace, IT, AI, business, administrative and abstract vocabulary.
- Do not add a word only because it is long or technical; it must be useful or meaningful in the source.
- Merge duplicates instead of creating another entry.
- Keep close synonyms in the same semantic cluster.
- Preserve the original source text unchanged.

### Nouns

- Store the singular lemma.
- Always store the definite article.
- Store the plural when it exists and is useful.

### Verbs

- Store the infinitive only once.
- Obligatory or conventional reflexive verbs must include `sich`.
- Store exactly three displayed forms: infinitive, Präteritum, Perfekt.
- Perfekt must include the correct auxiliary `hat` or `ist`.
- Preserve separable prefixes correctly.
- Include governed prepositions and cases when they are part of the lexical unit.

### Adjectives and adverbs

- Store the uninflected base form.
- Normalize participles to the verb when the source meaning is clearly verbal.

### Phrases

- Keep useful fixed expressions and collocations as complete lexical units.
- Do not split expressions whose meaning or usage depends on the combination.

### Translation

- Translate into natural Ukrainian.
- Keep meanings relevant to the source context first.
- German and Ukrainian must be separated by exactly ` -- ` in generated output.

## Frequency rules

- Frequency means occurrences in the normalized source text, not general corpus frequency.
- `surfaceForms` must contain only forms actually observed in a source or forms needed to count that source accurately.
- Do not invent counts.
- Run `npm run recount` after updating `surfaceForms`.
- Use `manualSourceCounts` only when automatic counting is ambiguous.
- Sorting within each semantic cluster is descending by accumulated source frequency.

## Data integrity

- `data/vocabulary.json` is the canonical editable file.
- Do not hand-edit `dictionary/dictionary.md`; regenerate it.
- Entry IDs must be stable.
- Do not rename an ID merely to improve style.
- When merging entries, combine translations, source forms, notes and counts, then remove the duplicate.
- Mark uncertain entries with `"status": "review"` rather than guessing.
- New topics require an update to `config/topics.json`.

## Required commands

After every vocabulary change, run:

```bash
npm run check
```

The command must finish without errors.

## Task completion report

Summarize:

- source processed;
- number of new entries;
- number of updated existing entries;
- number of merged duplicates;
- entries left with `status: review`;
- generated files;
- validation result.

## Scope control

Do not add application code, databases, UI frameworks, APIs or production dependencies unless the user explicitly requests them. This repository is intentionally file-based and portable.
