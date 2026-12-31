# Making a lesson

One lesson teaches one mechanism, idea or movement, and fits one sitting as set in `MISSION.md`.

## Before writing

1. Read this lesson's plan and `TAUGHT.md`. Open an old lesson only when this one builds directly on it, and then only the steps you need.
2. Open the sources and fill in the plan's **Important details**, **Material** and **Facts**. A detail is important if missing it would make the learner predict, decide or do something wrong. For each one, name that mistake; if you can't, it's a **side detail** and stays out of the lesson, however interesting it is. List every important detail the depth level needs, whatever the length: at level 3 that includes why it was designed that way, what it costs, and a comparison if one [serves this learner](#the-core).
3. **Too much for one sitting? Split it now.** Estimate the time as one minute for every 150 words on the page, plus the exercise. Commands finish faster than a learner types, reads and thinks, so guess that part generously. More than about 25 important details is usually two lessons. To split, make a second plan, share out the details, update `CURRICULUM.md`, and ask the learner whether they want the second lesson. Until they say yes, the home page shows it as "Suggested". A pause point is enough when it's up to a third too long. Estimate again when the page is finished, and put the honest time at the top. A detail may move to another plan, but it never just disappears.
4. Reread the finished plan right before you write the page. Write from the plan, not from what you remember of the sources.

**Spend tokens on the lesson, not on carrying text around.** Everything you load is reread at each later step. Search a long source file and open only the part you need; cut long command output; put small commands into one call. Never save by leaving out a detail, a source or a check.

## Building on earlier lessons

When the lesson needs something in `TAUGHT.md`, give a reminder of one sentence and link to the step that explains it. Then add what's new. Explain it again only when the learner got it wrong or marked it unclear, and then from a new angle. Write that reason in the plan. Recall questions bring old ideas back on purpose; that isn't repetition.

Continue the course's thread, but give the lesson its own situation and main picture (two pictures when it has two mechanisms). What the learner knows is in `NOTES.md` under Position, not in the fact that a lesson exists:

- **shown:** their answers prove it. A reminder of one sentence is enough.
- **read:** they did the lesson, but nothing proves it. Build on it with a fuller reminder: the idea, why it's true and one example, in two to four sentences.
- **not done:** say at the top which lesson comes first. Don't teach that lesson again inside this one.

## The core

Every lesson moves through this order. The profiles say what fills it.

1. **Situation:** a concrete problem from the course's thread, with a consequence. Short.
2. **The whole idea:** one picture and the answer in two sentences, using only words the learner already knows. Every later step hangs on it.
3. **How it works:** the mechanism in steps, down to the topic's depth level, with the main picture beside the text.
4. **Practise:** the learner does something and finds out at once whether it worked. Use the kind of practice chosen in `MISSION.md` where the topic allows it.
5. **Compare:** only with something the learner already knows or, from level 3, a choice their goals make them face. Show how the other one solves the same problem, what each costs, and when you'd pick which. With neither, skip this part.
6. **Recall:** a short mix from memory, including something from an earlier lesson.
7. **New case:** a situation the learner hasn't met, which they solve with this lesson's main idea. See below.
8. **What's next:** one source worth reading or watching, what follows, and a reminder to ask about anything unclear.

Parts can merge or be very short when the topic calls for it.

### The new case

Recall shows that an idea stuck. The new case shows that the learner can use it.

- The situation differs from the lesson's example, exercise and questions in more than names and numbers.
- It needs the main idea to get to a prediction, a decision or a repair, with a reason. Looking up one sentence isn't enough.
- Everything needed is on the page or in `TAUGHT.md` as shown. If it needs something else, state that in the case.
- There's one text box (`data-answer`), so it comes along when the learner copies their answers. The worked answer is folded and says how each step follows, and which wrong answer is tempting.
- It's optional like every question, and its time counts towards the sitting.
- For a skill or a craft it's something they do: the movement in another context, a piece with another ingredient. Then the answer is what they noticed.

### Practice between lessons

Physical skills and languages need repetition on several days, so their lessons end with a **practice plan** under "What's next". Other subjects get one only when a goal depends on speed or fluency. It gives 5 to 15 minutes a day: what to do, the sign that it's going well, what to change when it isn't, and the sign that they're ready for the next lesson. Keep it within the time in `MISSION.md`.

## Steps

A step is one section the learner reads and marks as clear or unclear. It opens with its **main point**: one sentence that says what the step teaches (`p.point`). The next sentence adds something new; it doesn't repeat the point. Apart from that there are **no required parts and no target length**. A very easy step can be the main point alone; a hard one takes the space it needs. Reasons, examples, pictures, analogies and what goes wrong are tools: use the ones that help this step land.

What to watch for, because it's where steps usually fail:

- a jump: B follows A only if you already know something the lesson didn't say
- a label in place of an explanation: "the leader handles this", "it's optimised"
- a detail put off as "an implementation detail" at a depth level that promises it
- one word with two meanings, such as "applied" to memory and "applied" to a file
- a question or command output the learner can't check or interpret from the page
- a planned fault given away before the learner meets it. Teach that point after the lab, and fold the solution
- a word used before it's explained. Explain it, or write "you'll see how in the lesson on backups" and add it to the gap log
- an analogy that's never tied back to the real thing, or whose limit isn't stated
- a side detail between the main point and the rule the learner has to use

### Fixing a step

Every check finds something to add, and a step that grows by patches loses its thread. So fix it this way, whoever found the problem: the fact checker, the fresh reader, the learner or the module check.

1. Try to solve it by cutting or reordering first.
2. Otherwise rewrite the whole step around its main point: the rule the learner uses comes first, then what limits it.
3. If the fix added text after the last reading round, give those steps and their neighbours to one new subagent, with the prompt of the [fresh-reader check](#fresh-reader-check). If `TAUGHT.md` already has this lesson's row, tell it to ignore that row. Do this once for all fixes together. Settle what it finds by cutting or rewording, then stop and tell the learner which fixes nobody has reread. A fix that only cuts needs no rereading.

## Questions

The page is always fully readable. Every question can be skipped, and none hides or locks anything.

- **Quick check:** one question after each main idea, about every three or four steps, in an `aside.check`. It asks for a consequence of what was just explained, and `.why` gives the reason. Warm-up questions from earlier lessons look the same: put one where its answer is needed next.
- **Try-first question:** asked before the explanation. Guessing helps people remember the thing they guessed about, and little else, so use one only when all three are true:
  1. the learner already knows enough to reason about it
  2. most people's intuition is wrong here, or they can physically try it and notice something
  3. nothing above it or beside it gives the answer away, including the whole-idea picture

  Put it right before the step that answers it, with a "Show me" link to that step. Most lessons have none.

## Folded away and tapped

- **Sources and details** (`details.more`) holds source links at the end of a step, and exceptions this learner is unlikely to meet; the visible rule then says "usually". A disagreement between sources goes there too, unless it changes what the learner would do or say. It isn't a store for side details: those are cut. Keep these visible: an important detail, a safety warning, and anything you didn't test.
- **Terms:** explain a term in the text where it first appears, and add it to the course's `assets/terms.js`. In later steps and lessons, make its first use a tappable word (`button.term`). A few in each lesson are enough; a text full of dotted lines is hard to read.

## Truth

- Look up versions, defaults, numbers and quotes in a source while writing this lesson. Link it where the claim is made.
- Say what kind of claim it is when it matters: **documented**, **observed** (you or the learner ran it) or **inferred** (your reasoning).
- Run commands exactly as they stand on the page, in bash and in interactive zsh. A `#` comment behind a command fails when it's pasted into zsh, so leave those out.
- When you didn't test something, say so. When sources disagree, don't present one side as settled.
- State what a simulation or simplified picture leaves out.
- When you stage a failure, confirm in a source that the real one looks the same. Cutting a file short isn't a power cut if the program fills its files with zeros in advance.

## Writing

Write in the learner's language: short sentences, common words, one name for each thing. Speak to the learner as "you". Then run the finished text through `humanizer`, and check afterwards that no fact changed.

Quiz options should be alike in length and tone, and all plausible. The page shuffles them. `.why` explains the right answer and why the tempting one is wrong.

## Making the page

Copy this skill's `assets/` into the course the first time, except the two templates. Copy the files whole, even if this course won't use every part: a shortened copy loses controls the learner expects. If copying is blocked, read each file and write it out unchanged. Start each lesson from [assets/lesson-template.html](assets/lesson-template.html). The comments at the top of `lesson.js` and `player.js` say how to use them. In another language, translate `strings.js` and set `lang` (and `dir="rtl"` where needed).

Anything a second lesson could use goes in the course's `assets/`. Link the previous lesson and this one to each other in `.lesson-nav`. For markup that the template doesn't show, look at one finished lesson of the course.

Reference sheets hold what the learner will look up later: commands, forms, sequences, comparison tables.

## Fact check

The writer is the worst person to find their own mistake, and the learner can't find it. Do this when the page is written and before the fresh reader sees it, so the reader gets the corrected text.

1. List the **risky claims** in the plan, each with its source: rules and their exceptions, "always" and "never", numbers and defaults, the order of events, safety, the right answers of the questions, what the pictures show, and the new case: that its situation can really occur, and that its solution is right. Leave out what does no harm when it's slightly off.
2. Give a new subagent the path of the lesson, that list with the source links, and this task:

   > Try to prove each claim wrong. Open its source and read the part that decides it, not a summary. Look for the exception, the version and the case at the edge. Compare the claim with how the lesson words it, in the text and in the pictures. For each claim answer **supported**, **wrong**, **exception missing** or **not found**, with a short quote and where it stands. "Not found" is a good answer; never fill it in from memory. Also name any other statement in the lesson that you find to be wrong. Don't comment on style.

3. Settle every finding by looking at the source yourself, because the checker can be wrong too. Correct the plan and `terms.js`, and the lesson as in [Fixing a step](#fixing-a-step). For a missing exception, soften the rule ("usually") or fold the exception; show it only if the learner would go wrong without it. Test what wasn't found, mark it as inferred, or take it out.
4. When a later change touches a fact, check that claim against its source again, also after the last reading round.

If you can't use subagents, go through the list yourself with the sources open after the page is finished, and tell the learner that nobody independent checked the facts.

## Fresh-reader check

This tests whether the lesson can be understood, before the learner spends time on it. It doesn't test whether it's true.

1. The plan's **Important details** are what you'll compare with. Check the profile's own rules too, such as the settings table for a system.
2. **After writing**, give a new subagent (a mid-sized model is good enough, if you can choose) only three things: the paths of the lesson, `assets/terms.js` and `TAUGHT.md`. For a first lesson, write down what the learner already knows instead of `TAUGHT.md`. Keep the plan out of its prompt. `terms.js` already holds the words this lesson adds, so name them in the prompt as unknown. Ask it:

   > You are this learner. You know the claims in `TAUGHT.md` and the words in `terms.js`, and nothing else about this subject. You do **not** know these words yet: {the terms this lesson adds}. If the lesson uses one before explaining it, report that. Read only these files. Read the lesson from top to bottom, including the text of every picture and player stage. Use nothing you know from elsewhere. For each step: (1) explain in your own words what it teaches and how it works, with every detail you think matters; (2) quote any sentence where you got stuck, had to guess, met an unexplained word, could have understood it in two ways, or that disagrees with another part of the lesson, and say whether that kept you from understanding the step or was minor; (3) quote every passage longer than one sentence that explains something `TAUGHT.md` says you already know, and say what you'd skip as repetition. At the end, say in your own words why it was designed this way, what that costs, and what you, as someone who uses it, would now do differently, if the lesson told you. Then work out the new case step by step, name the sentence in the lesson behind each step, and say which step has none. Last, look at what the lesson says the learner will be able to do. Quote every passage you could remove and still do that, answer the questions and solve the new case, and say whether it interrupted a step. Don't suggest improvements and don't be polite.

   While it reads, do the browser check and prepare the course files instead of waiting.

3. **Compare** its explanation with your list. A detail that's missing or wrong, or a place where it got stuck, means the step needs work. So does a step of the new case that nothing on the page supports. If it finds two statements that contradict each other, check the source before rewriting: the lesson may be wrong. Change steps as in [Fixing a step](#fixing-a-step). Cut a second explanation down to a reminder and a link, unless the plan gives a reason for it.
   For every passage it could do without, cut it, fold it if it's an exception or a source, or write in the plan which goal or later lesson needs it. The reader doesn't know the later lessons, so this is your decision.
4. **Check the depth.** Compare its answers with the plan's depth level. If it can say what happens but not why, and the plan says level 3, the lesson is too shallow: go back to the sources.
5. Check changed steps with another new subagent. It reads only the whole idea, the changed steps and the steps next to them, and the claims in `TAUGHT.md`. After two rounds, stop, apart from the one short reading in [Fixing a step](#fixing-a-step), and tell the learner which steps are still weak.

Write the result of the fact check and of each round under **Checks** in the plan. After the last round, and not before, add the lesson's row to `TAUGHT.md`: a reader who sees it already knows the answers. Compare each claim in the row with its step once more, and add the lesson's ideas to `REVIEW.md`. If you can't use subagents, do the comparison yourself after the page is finished, one step at a time, and tell the learner that no independent reader checked it.
