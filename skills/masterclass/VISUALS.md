# Pictures and video

Every mechanism gets a picture with short text next to it. The learner's preference decides what **leads**: what comes first and gets the most room. A reader still gets the picture; someone who prefers video still gets the text.

## Which picture

Ask what the learner has to see, then choose:

| They need to see | Use |
|---|---|
| Something changing over time, in order | The step-by-step player |
| Cause and effect they can try | An interactive piece, where the caption says what to notice after they press |
| Parts and how they connect | `archify` architecture |
| Who says what to whom | `archify` sequence |
| A decision or a troubleshooting path | `archify` workflow |
| States and what moves between them | `archify` lifecycle |
| Data and how it relates | `archify` ERD or class |
| What something looks like up close: bytes, a page, a sentence, a hand | A labelled drawing in inline SVG, or a real photo with a licence that allows it |
| Amounts, comparisons, growth | A chart |
| A body movement | Checked video, with key positions drawn |

One main picture carries a lesson. Add another only when it shows something the first can't, such as a second mechanism. Small still drawings beside a step are fine.

## Making them

- Names in the picture, text and commands match exactly.
- A picture that answers a try-first question comes after the question, not beside it.
- Colour never carries meaning alone; add a label, line style or shape.
- Text in a picture stays readable at phone width: at least 11px on screen, or let the picture scroll. Prefer a taller, narrower drawing.
- Open the result and look at it before using it. Check for overlaps, cut-off text and arrows pointing the wrong way.
- With `archify`, keep the source and finished HTML in `diagrams/`, show the exported SVG in the lesson and link to the interactive version.
- The player stands beside its text on a wide screen and follows the paragraph being read. Draw it about as tall as it is wide, or slightly taller, so all of it fits on a laptop screen. Give each stage one to four lines of text, and put the paragraphs that follow the last stage in the player's `.after`, so the picture stays in view.
- When bullets explain one listing or picture, put them side by side: `.side`, or `.side.listing` for code.
- For the player, give each part a `data-part` name. Each stage changes one thing and says why it changed.

## Video

You can't watch a video, so include one only when you can show it's right:

1. **It exists and can be watched.** For YouTube, `https://www.youtube.com/oembed?format=json&url=VIDEO_URL` returns its title and channel.
2. **It covers this step.** Its transcript, chapters or description says so, or a trusted source recommends it for exactly this.
3. **Its maker is credible:** the project itself, a recognised teacher, a university, a known practitioner.
4. **It's current** for the version you teach.

Link to the start time only when a transcript or chapter confirms it; otherwise say which chapter or part to look for. Tell the learner what to look for while watching, and how long it takes. Note in `RESOURCES.md` how you checked it.

If nothing passes, say so in the lesson and use a player or drawing. A step must work without its video, except for a movement that can't be shown another way.

Use a link with a clear label by default. Embeds often fail in pages opened from disk.
