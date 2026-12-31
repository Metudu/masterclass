# Look and experience

Two layers. `lesson.css`, `lesson.js` and `player.js` hold the layout and controls. They're the same in every course, so the learner never relearns the page. `theme.css` holds the course's own identity and is the file you design.

## The course look, once per course

Call `frontend-design` with this brief, filled in:

> Design the visual identity for a course on {subject}, for {learner and goal}, read for {minutes} at a time. It's a document for reading and studying, so the reading column stays calm. The layout and controls already exist; you decide only the values in `theme.css` (colours for light and dark, fonts, heading weight, corner radius) and an illustration style for diagrams: line weight, shapes, how the highlighted part looks. Take the choices from the subject's own world.

- Fonts must work offline: a system stack, or font files with an open licence saved in `assets/fonts/`. They must cover the course's script; check Turkish, Arabic or other special letters.
- Keep every pair marked "contrast" in `theme.css` at 4.5:1 or better, in light and dark.
- Record the illustration style in `NOTES.md`, so later lessons draw the same way.
- Don't redesign between lessons unless the learner asks.

## The home page

Start from [assets/home-template.html](assets/home-template.html) and save it as `index.html`. It answers four questions, in this order: what's next, what to review, how deep each topic goes and what's done, where the reference sheets are. The depth table is the course map: filled means the learning records show it, outlined means planned. When a lesson is made but not done yet, its row stays outlined and its text says "Ready". "Next" shows the earliest lesson that isn't done, then any others that are ready. Update it after every lesson and every round of feedback.

The learner's answers and position are saved in their browser, where you can't read them. "Copy my answers" is how they reach you. Tell the learner this once.

## Design check

**Every lesson and every change to the home page:**

1. Run impeccable's detector on the file: `<impeccable skill folder>/scripts/impeccable detect --json FILE`. Fix each finding, or note why it's intentional. It reads the page's code, not its meaning.
2. Open the page in a browser, using whichever browser tool you have. Look at it at desktop width and at 390px, in light and dark. Scroll through each player in both directions: the picture must match the paragraph and stay fully in view. Try the player's buttons, the bar at the top, a tapped word, a folded part and the questions. Nothing may be hidden behind a question. The console shows no errors.

**The first lesson of a course, and after a change to the layout:** also use `impeccable` to critique and audit the page. It's a reading page; keep the brief above when its advice would make the page louder.

**Without `impeccable`,** check by hand:

- body text contrast 4.5:1 or better, in light and dark
- lines of 60 to 75 characters, and nothing wider than the phone screen except things that scroll on purpose
- headings in order, one `h1`
- everything works with the keyboard, with a visible focus
- buttons at least 40px high and named by what they do
- pictures have a text description, and motion stops when the system asks for less
- one thing on each screen stands out: the thing to look at next
