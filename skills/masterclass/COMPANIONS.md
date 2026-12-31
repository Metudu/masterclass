# Companion skills

Each job has one owner, so advice never conflicts.

| Job | Skill | Without it |
|---|---|---|
| Interview | `grilling` | Ask the questions in [INTERVIEW.md](INTERVIEW.md) yourself, a few at a time, following its rules on when to recommend an answer |
| Diagrams | `archify` | Inline SVG with the drawing classes in `assets/lesson.css` |
| Clear text | `humanizer` | The writing rules in [LESSON.md](LESSON.md) |
| Course look | `frontend-design` | The neutral `assets/theme.css`, with only the accent colour changed |
| Design check | `impeccable` | The checklist in [DESIGN.md](DESIGN.md) |

A skill counts as available when it's in your skill list, possibly with a prefix such as `mattpocock-skills:grilling`. `grill-me` and `grill-with-docs` can only be started by the learner; `grilling` is the one you can call.

If any are missing at the start of a course, tell the learner once: which ones, what each adds, and the install command below. Then carry on with the fallback. Installing is their decision and their action. Record what's missing in `NOTES.md` so you don't ask again.

| Skill | Install |
|---|---|
| `grilling` | `npx skills add mattpocock/skills --skill grilling` |
| `frontend-design` | `npx skills add anthropics/skills --skill frontend-design` |
| `impeccable` | `npx impeccable install --scope=global --no-hooks` (without `--no-hooks` it checks every UI file edited in every project) |
| `archify` | See https://github.com/tt-a1i/archify |
| `humanizer` | See https://github.com/blader/humanizer |

When a lesson was made with a fallback, say so in your message to the learner.
