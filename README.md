# Deutsch B1–C2 Personal Vocabulary

Персональний німецько-український словник, який накопичує лексику з робочих зустрічей, статей, транскриптів і документів.

Проєкт побудований так, щоб **Codex виконував мовний аналіз**, а локальні скрипти забезпечували стабільний формат, перевірку дублікатів, підрахунок частоти та генерацію словника.

## Що зберігається

- лише корисна лексика орієнтовно від B1 до C2;
- професійна, технічна та абстрактна лексика;
- іменники з артиклем і множиною;
- дієслова у форматі `Infinitiv, Präteritum, Perfekt`;
- зворотні дієслова із `sich`;
- керування дієслів із прийменником і відмінком;
- український переклад;
- тематична група та семантичний кластер;
- форми слова, знайдені у джерелах;
- частота в кожному джерелі;
- джерело походження.

У згенерованому словнику німецька частина та переклад завжди розділяються:

```text
berücksichtigen, berücksichtigte, hat berücksichtigt -- враховувати
```

## Вимоги

- Git
- Node.js 20 або новіший
- Python 3.10+ лише для конвертації ODT/DOCX/PDF у текст
- Codex CLI, Codex IDE extension або Codex у GitHub

Проєкт не має обов’язкових npm-залежностей.

## Початкове налаштування

```bash
git init
npm run check
```

Запусти Codex із кореня репозиторію. Він автоматично прочитає `AGENTS.md`.

Для перевірки:

```bash
codex --ask-for-approval never "Стисло перекажи активні правила цього репозиторію."
```

## Додавання нового джерела

### 1. Перетвори документ у текст

```bash
python3 scripts/extract_source.py \
  "/path/to/article.odt" \
  "sources/ki-meeting-2026-07-14/source.txt"
```

Підтримуються `.txt`, `.md`, `.odt`, `.docx`. Для PDF потрібен пакет `pypdf`:

```bash
python3 -m pip install pypdf
```

### 2.

### 3. Дай завдання Codex

У Codex:

```text
$update-dictionary Опрацюй джерело ki-meeting-2026-07-14.
Додай нову корисну лексику, онови частотність наявних слів,
не додавай очевидну лексику A1–A2 і згенеруй словник.
```

Або використай готовий шаблон із `templates/codex-import-task.md`.

### 4. Перевір результат

```bash
npm run check
git diff
```

`npm run check` виконує:

1. перерахунок частоти за знайденими формами;
2. структурну перевірку даних;
3. генерацію `dictionary/dictionary.md`.

## Основні файли

```text
AGENTS.md                              постійні інструкції для Codex
.agents/skills/update-dictionary/      повторюваний Codex workflow
data/vocabulary.json                   головна база лексики
data/sources.json                      реєстр джерел
config/topics.json                     порядок тематичних груп
sources/<source-id>/source.txt         нормалізований текст джерела
dictionary/dictionary.md               згенерований словник
docs/LEXICOGRAPHY_RULES.md             правила відбору й нормалізації
docs/DATA_MODEL.md                     формат записів
templates/codex-import-task.md         типовий запит до Codex
```

## Принцип роботи з Git

Для кожного джерела бажано робити окремий commit:

```text
vocab: import KI-Kompetenzteam meeting 2026-07-14
```

Перед commit завжди перевіряй `git diff` і запускай `npm run check`.
