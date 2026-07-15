# Workflow

## Import one source

1. Extract normalized UTF-8 text into `sources/<source-id>/source.txt`.
2. Add the source to `data/sources.json`.
3. Ask Codex to use `$update-dictionary`.
4. Review changes in `data/vocabulary.json`.
5. Run `npm run check`.
6. Review `dictionary/dictionary.md`.
7. Commit source metadata, vocabulary changes and generated dictionary together.

## Updating an existing entry

When a lemma appears in a new source:

- do not add a duplicate;
- extend `surfaceForms` only with relevant observed forms;
- improve translations only when the new context adds a real meaning;
- keep the same ID;
- allow `npm run recount` to update `sourceCounts`;
- change the topic or cluster only when the old grouping is clearly wrong.

## Reviewing uncertain entries

Filter `data/vocabulary.json` for `"status": "review"`, verify the item, then change it to `approved`.

## Recommended commit types

```text
vocab: import <source>
vocab: merge duplicate entries
vocab: correct verb forms
topics: refine semantic clusters
tooling: improve validator
docs: clarify extraction rules
```
