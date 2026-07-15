# Lexicography rules

## 1. Selection boundary

Select vocabulary that is useful for an independent German learner working around B2, while retaining relevant B1, C1 and C2 vocabulary.

Remove obvious basic vocabulary such as common everyday verbs and nouns when their meaning and usage are transparent. Examples normally excluded:

- sein, haben, machen, gehen, kommen;
- die Frage, die Zeit, das Problem;
- gut, neu, groß, klein.

Exceptions:

- a fixed expression has a non-literal meaning;
- a basic word participates in a professionally useful collocation;
- a verb-preposition combination must be learned as one unit;
- the source uses a specialist meaning.

## 2. Priorities

Prefer, in this order:

1. workplace and professional vocabulary;
2. useful verb-preposition combinations;
3. abstract nouns common in formal German;
4. specialist IT, AI, business and administrative terminology;
5. productive verbs used in meetings and documentation;
6. useful collocations and idiomatic expressions;
7. less frequent advanced adjectives and adverbs.

## 3. Lemmatization

### Nouns

Normalize to nominative singular and include article.

```text
Anwendungsfälle -> der Anwendungsfall
Datenbanken -> die Datenbank
```

Plural-only words may remain plural and must be documented in `notes`.

### Verbs

Normalize conjugated and participial forms to the infinitive.

```text
umgesetzt -> umsetzen
erschien -> erscheinen
hat sich gewandelt -> sich wandeln
```

The displayed form is:

```text
Infinitiv, Präteritum, Perfekt
```

Examples:

```text
umsetzen, setzte um, hat umgesetzt
erscheinen, erschien, ist erschienen
sich entscheiden für, entschied sich für, hat sich für ... entschieden
```

Do not duplicate the infinitive.

### Adjectives

Normalize inflected forms:

```text
wirtschaftlichen -> wirtschaftlich
strukturierten -> strukturiert
```

### Variants and spelling

Correct obvious transcription or spelling errors, but retain the observed variant in `surfaceForms` only when necessary for counting.

```text
anschlißen -> anschließen
Webseit -> Webseite
Zusamen fasen -> zusammenfassen
```

Do not silently reinterpret a genuinely ambiguous word. Use `status: review`.

## 4. Reflexive verbs

Use `sich` only when the target lexical meaning is reflexive.

```text
sich beschäftigen mit
sich entscheiden für/gegen
sich verlassen auf
```

Do not turn a normal transitive verb into a reflexive verb merely because a reflexive construction is theoretically possible.

## 5. Verb government

Store the preposition and case when they are part of the learned unit.

```json
"governance": [
  {
    "preposition": "auf",
    "case": "Akkusativ"
  }
]
```

For two complements, preserve both in `lemma` and document them:

```text
sich bei jemandem für etwas bedanken
```

## 6. Semantic grouping

Every entry has:

- one primary `topic`;
- one narrower `cluster`.

Close synonyms belong together:

```text
bewerten
beurteilen
einschätzen
abschätzen
```

Do not create clusters containing only one entry unless no meaningful grouping exists.

## 7. Translation

- Use standard Ukrainian.
- Put the contextually relevant meaning first.
- Use semicolons for distinct meanings.
- Do not add a long explanation where a concise translation is enough.
- Clarify register or context briefly in parentheses when useful.

```text
nachjustieren -- додатково коригувати
der Fachbereich -- профільний підрозділ
abstürzen -- аварійно завершувати роботу (про програму)
```

## 8. Frequency

Count all observed inflected surface forms that belong to the same lemma. Do not mix derivationally different parts of speech: `Umsetzung` is a separate noun, not a surface form of `umsetzen`.

Automatic counting is case-insensitive and uses exact Unicode word/phrase boundaries.

Use `manualSourceCounts` when:

- a surface form has multiple unrelated meanings;
- automatic counting would double-count overlapping expressions;
- a transcript contains malformed forms that require contextual judgment.

## 9. Quality control

Before approving an entry, check:

- Is it genuinely useful beyond A1–A2?
- Is the lemma correct?
- Is the article correct?
- Are Präteritum and Perfekt correct?
- Is `hat`/`ist` correct?
- Is reflexivity correct?
- Is verb government correct?
- Is the Ukrainian translation natural?
- Is the semantic cluster appropriate?
- Are source forms actually present?
