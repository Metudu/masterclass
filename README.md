# masterclass

A skill that teaches you one subject in depth. It asks what you want to be able to do, plans a course with you, and makes the lessons one at a time as web pages on your own computer.

It's for people who want to understand something properly and use it: a language, an instrument, a tool, a theory, a craft.

| How a QR code works | E to A on guitar |
|---|---|
| ![A lesson page with a real QR code. Its corner squares are outlined and its extra part is orange.](docs/images/qr-code.png) | ![A lesson page with chord charts of E and A side by side.](docs/images/guitar.png) |

## Install

In a terminal, run:

```
npx skills add Metudu/masterclass
```

It asks which tools to install the skill for. Add `-g` to have it in every folder instead of only the current one.

## Use

Make an empty folder for the course, start your agent in it, and call the skill with your subject:

```
/masterclass I want to read simple Spanish news articles
```

1. **Interview.** It asks about your goal, what you already know, your time and how you like to learn. You approve a short summary.
2. **Course map.** You get a list of topics, with how deep each one goes and why. You can change it.
3. **Lessons.** Each chat makes one lesson: explanations, pictures, something to try, and a new case to solve on your own. Every question can be skipped.
4. **Answers and review.** Paste your answers into the next chat. It explains what went wrong, corrects the lesson if it was unclear, and brings older ideas back after days and weeks.

A small goal, such as one chord change, gets a single lesson instead of a course. You can learn in any language your model writes well.

## How lessons are checked

Before you see a lesson, two separate agents go through it:

- A **fact checker** opens the sources and tries to prove the lesson's risky claims wrong.
- A **fresh reader** knows only what you know. It reports where it got stuck and what it could do without.

## Good to know

- **It uses a lot of tokens.** One lesson in our test course used 1.2 to 1.5 million, weighted by price: output counts more, reused text less. On a small plan, a single lesson can take a large part of your limit.
- **It can still be wrong.** The checkers are AI too. Lessons link their sources, so look things up when it matters.
- **It's new.** Only a few courses have been made with it so far, all in the same tool. The setup for Codex, OpenCode and Antigravity follows their documentation, but hasn't been tested in them yet. If your tool can't start separate agents, the teacher does the checks itself and tells you so. Reports of what confused you are welcome as issues.
- **Your course stays in your folder.** What you type into a lesson page stays in your browser until you copy it. Your coding tool sends the chat, and the course files it reads, to its AI provider as usual.

## Examples

Download the repository and open these files in a browser:

- `examples/qr-code/lessons/0001-qr-code.html`: why a damaged QR code still scans. About 20 minutes, no technical knowledge needed.
- `examples/guitar-e-to-a/lessons/0001-e-to-a.html`: changing from E to A without a pause. About 30 minutes with a guitar.

The `plans` folder next to each lesson shows the teacher's side, with the answers and what the checks found.

## Optional extras

The skill works alone. With a few other skills installed, it uses them for the interview, diagrams, clear text and design. [COMPANIONS.md](skills/masterclass/COMPANIONS.md) lists them with their install commands.

## How it's made

- [`skills/masterclass`](skills/masterclass): the skill itself
- [`GLOSSARY.md`](GLOSSARY.md): what the words mean
- [`docs/adr`](docs/adr): why it works the way it does

## Licence and credits

[MIT](LICENSE). Some file formats are adapted from Matt Pocock's `teach` skill; see the [notice](skills/masterclass/THIRD-PARTY-NOTICES.md).
