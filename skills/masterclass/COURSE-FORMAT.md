# Course files

```
MISSION.md            the agreed brief: why, goals, starting point, approach, limits
CURRICULUM.md         the approved map
TAUGHT.md             what each finished lesson taught, one row each
REVIEW.md             which ideas come back, and when
NOTES.md              how to teach this learner, where the course is, gap log
plans/slug.md         one lesson plan for each lesson of the current module
plans/closing-module-1.md  case and criteria for closing a module
RESOURCES.md          sources you've opened
index.html            home page
lessons/0001-slug.html
reference/            sheets the learner returns to, glossary.html first
records/0001-slug.md  learning records
diagrams/             archify sources and exports
assets/               copied from this skill, plus this course's own components and lab scripts
  terms.js            the meaning of each term, once for the whole course
```

Each fact has one home. Other files point to it. Create a file when there's something to put in it; a one-lesson course has a lesson plan but no `TAUGHT.md` or `REVIEW.md`. Learner-facing files are in the learner's language.

## MISSION.md

```md
# Mission: {subject}

Agreed: {date}. {Only for a small goal: One lesson.}

## Why
{One to three sentences: what changes in their life or work.}

## Goals
- {Something observable they will do}

## Starting point
- {Prerequisite}: {known, shaky or new}, because {what their answer showed}

## Approach
- Route: {what orders the course, and why}
- Practice: {what they do in lessons}
- Proof: {how they'll show they got there}
- Leads: {pictures, interactive pieces, video or text}

## Limits
- {Time a week, length of a sitting, deadline, language, budget, equipment}

## Out of scope
- {What they chose to leave out}
```

`Agreed` is added when the learner approves the brief, and not before. Write "(chosen by the teacher)" behind anything they left to you. A one-lesson version leaves out route, practice and proof. Change this file only with the learner's agreement, and update the date.

## CURRICULUM.md

```md
# Curriculum: {subject}

Approved: {date}. Profiles: {system, theory}. Time: about {hours}, {weeks} at {hours a week}.

**Thread:** {one story, project or running example that grows through the course}

## Module 1: {name}

Closes when the learner has: drawn {x}, solved {kind of unseen problem}, defended {decision}.

| # | Topic | Depth | Why this deep | Status |
|---|---|---|---|---|
| 1 | {topic} | 3 | {goal it serves} | planned |

Pieces: {what the topics have to add up to}
```

The learner can read this file, so name only the area of a planned fault or test, never the answer. Plan the current module in detail and later ones in outline. Plan a comparison, or one full comparison near the end, only where the learner knows the rival or a goal makes them choose.

## NOTES.md

```md
# Notes

## This learner
- {preference or fact, and where it came from}

## Position
- Done / Now / Next:

| Lesson | State | Since |
|---|---|---|
| {number and topic} | {not done, read or shown} | {date} |

## Gap log
| Used before it's explained | Opened | Due | Closed |
|---|---|---|---|

## Facts to remember
- {version, correction or trap that several lessons need, with the date checked}
```

**Not done:** made, but the learner hasn't studied it, or you don't know. **Read:** they say they did it, or marked it as finished, and nothing proves they understood. **Shown:** their answers prove the main idea, and a learning record says so.

A fact, weak spot or trap that only one lesson needs goes in that lesson's plan. In the gap log, name lessons by topic, because numbers aren't fixed until a lesson is made.

## Lesson plans

`plans/slug.md`, named after the topic. A lesson gets its number only when it's made, so splitting one doesn't rename the others.

```md
# Plan: {topic}

Contains answers. For the teacher.

## Scope
- Teaches: {the one mechanism, idea or movement}
- Depth: {level, and what the learner can do at that level}
- Builds on: {ideas from TAUGHT.md, with links to their steps}
- Not here: {neighbouring idea, and the lesson it belongs to}
- Closes: {gaps from the gap log}
- Brings back: {weak spot, record number}
- Sources to start from: {links}

## Important details
{Grouped by step and numbered, each with the source that supports it. No side details}

## Material
{Main example, main picture, what the learner tries, planned fault, new case and its solution, practice plan if there is one}

## Facts
- {version, number or trap for this lesson only, with the date checked}

## Risky claims
- {claim as the lesson words it}: {source, with the place that decides it}

## Checks
{Fact check: what was wrong, missing an exception or not found. Each round: what was missing, unclear, repeated or too shallow, and what changed. What the reader could do without: cut, folded, or kept for which goal or lesson}
```

**Scope** is written at the start of the module. **Important details**, **Material** and **Facts** are written when the lesson starts, before the page. **Risky claims** come when the page is written, and **Checks** after that.

## Closing a module

`plans/closing-module-N.md`, written before the learner gets the first part:

```md
# Closing module {N}: {name}

Contains answers. For the teacher.

## Case
{A situation from their goals that no lesson, lab or review question has used}

## Tasks
{The three parts, worded as the learner will get them, and the aids they may use}

## Criteria
- **Draw or demonstrate:** {three to five things that must be there and right}
- **Solve:** {the result, and the reasons that must be given}
- **Defend:** {the decision, its cost, and the strongest objection to answer}

## Wrong answers to expect
- {answer}: {the belief behind it}

## Check
{Trying the test out: steps nothing in the course supports, criteria the task didn't ask for, and what changed}

## Result
{Date. For each criterion: met or not, with the learner's words as evidence}
```

## TAUGHT.md

```md
# Taught so far

| Lesson | Ideas, as short claims | Example and picture |
|---|---|---|
| [7 What survives a crash](lessons/0007-slug.html) | `#saved` The log is on disk before the client hears OK · {next claim} `#files` {claim} | {the example, the main picture, the comparison if there is one} |
```

This is an index. One claim of about ten words for each idea. The step that explains it stands in front as its anchor, once for all its claims; the path is in the first column. The explanation stays in the lesson. Later lessons trust this file without opening the old one, so each claim must be true as it stands, with its exception. Include commands and options that later lessons will use. Every new lesson reads this file, so keep a row to about 1,000 characters; fifty of them must still be quick to read. When it's longer, leave out what no later lesson will need. Start with a row for what the learner knew before the course.

## REVIEW.md

```md
# Review

| Idea | Step | Last asked | Result | Due |
|---|---|---|---|---|
| {the idea as a claim} | lessons/0007-slug.html#saved | {date} | {right, wrong or half, and what was missing} | {date} |
```

Ideas forgotten since the lesson don't show up by themselves, so the important ones come back on a date.

- When a lesson is made, add two to four ideas: those that a goal or a later lesson depends on. Their due date is "after the lesson". Not every idea in `TAUGHT.md` belongs here.
- When the learner has done the lesson, set the due date to 3 days later.
- After a right answer the gap grows: 3, 10, 30, then 90 days. After a right answer at 90 days, remove the row.
- A wrong answer, or a right one with a wrong reason, goes back to 3 days. So does an idea that failed in a new case or a module closing.
- Ask for a prediction or a reason in a new situation each time. The same question again tests whether they remember the question.
- A skipped question stays due. When an answer is wrong, explain it at once and write a learning record if it changes what comes next.

## RESOURCES.md

One line for each source: link, what it covers, when to use it, date opened. Group as **How it works**, **Why and limits**, **Rivals**, **Watch**, **People** (communities) and **Gaps**. Remove sources that turn out weak.

## Learning records

```md
# {What is now known, or was corrected}

{One to three sentences: the evidence, and what it changes about what comes next.}
```

Write one when the learner proves understanding, shows prior knowledge, drops a wrong belief, or changes the goal. Reading a lesson isn't evidence. When a later record contradicts an earlier one, mark the old one "Superseded by 0007" and keep it.

## Glossary

`assets/terms.js` holds one agreed word for each idea, defined in one or two sentences. Every lesson uses exactly these words. Add a term when a lesson has explained it. A later lesson may make a definition more exact, as long as it still fits every earlier lesson. `reference/glossary.html` shows them all: load `terms.js` and `lesson.js` there and add `<dl data-terms></dl>`.

The mission, record and glossary formats are adapted from Matt Pocock's `teach` skill (MIT).
