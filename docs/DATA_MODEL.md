# Data model

The canonical file is `data/vocabulary.json`.

## Entry example: noun

```json
{
  "id": "noun-anwendungsfall",
  "lemma": "Anwendungsfall",
  "partOfSpeech": "noun",
  "article": "der",
  "plural": "Anwendungsfälle",
  "translationsUk": ["сценарій використання"],
  "topic": "entscheidungen-bewertung",
  "cluster": "проєктні рішення",
  "surfaceForms": ["Anwendungsfall", "Anwendungsfälle"],
  "manualSourceCounts": {},
  "sourceCounts": {},
  "status": "approved",
  "notes": ""
}
```

## Entry example: verb

```json
{
  "id": "verb-beruecksichtigen",
  "lemma": "berücksichtigen",
  "partOfSpeech": "verb",
  "forms": {
    "preterite": "berücksichtigte",
    "perfect": "hat berücksichtigt"
  },
  "translationsUk": ["враховувати"],
  "topic": "entscheidungen-bewertung",
  "cluster": "оцінювання й пріоритезація",
  "surfaceForms": ["berücksichtigen", "berücksichtigt"],
  "manualSourceCounts": {},
  "sourceCounts": {},
  "status": "approved",
  "notes": ""
}
```

## Entry example: reflexive verb with preposition

```json
{
  "id": "verb-sich-verlassen-auf",
  "lemma": "sich verlassen auf",
  "partOfSpeech": "verb",
  "forms": {
    "preterite": "verließ sich auf",
    "perfect": "hat sich auf ... verlassen"
  },
  "governance": [
    {
      "preposition": "auf",
      "case": "Akkusativ"
    }
  ],
  "translationsUk": ["покладатися на"],
  "topic": "kommunikation-zusammenarbeit",
  "cluster": "довіра й відповідальність",
  "surfaceForms": ["sich verlassen auf", "verlässt sich auf"],
  "manualSourceCounts": {},
  "sourceCounts": {},
  "status": "approved",
  "notes": ""
}
```

## Fields

| Field | Required | Meaning |
|---|---:|---|
| `id` | yes | Stable ASCII identifier |
| `lemma` | yes | Canonical German lexical unit |
| `partOfSpeech` | yes | `noun`, `verb`, `adjective`, `adverb`, `phrase`, `other` |
| `article` | nouns | `der`, `die`, `das` |
| `plural` | no | Nominative plural |
| `forms` | verbs | `preterite`, `perfect` |
| `governance` | no | Governed preposition and case |
| `translationsUk` | yes | One or more Ukrainian meanings |
| `topic` | yes | Topic ID from `config/topics.json` |
| `cluster` | yes | Human-readable semantic subgroup |
| `surfaceForms` | yes | Forms used for automatic counting |
| `manualSourceCounts` | no | Per-source overrides |
| `sourceCounts` | generated | Count per source after `npm run recount` |
| `status` | yes | `approved` or `review` |
| `notes` | no | Short usage or uncertainty note |

## Source registry

`data/sources.json` contains:

```json
{
  "version": 1,
  "sources": [
    {
      "id": "ki-meeting-2026-07-14",
      "title": "KI-Kompetenzteam 14.07.2026",
      "date": "2026-07-14",
      "textPath": "sources/ki-meeting-2026-07-14/source.txt",
      "originalPath": "",
      "notes": ""
    }
  ]
}
```

`textPath` must point to UTF-8 plain text.
