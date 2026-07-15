# Codex task: import a vocabulary source

Use the repository skill `$update-dictionary`.

Process source:

```text
<SOURCE_ID>
```

Requirements:

- read the complete normalized source;
- extract useful German vocabulary approximately B1–C2;
- remove obvious A1–A2 vocabulary;
- retain advanced and specialist vocabulary;
- normalize nouns, verbs, adjectives, adverbs and phrases according to repository rules;
- merge duplicates;
- group close synonyms into semantic clusters;
- update observed `surfaceForms`;
- use `status: review` for uncertain grammar or translation;
- run `npm run check`;
- report new, updated, merged and review-required entries.
