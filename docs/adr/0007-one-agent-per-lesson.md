# One agent makes a whole lesson

Each lesson used about 1.5 million weighted tokens (three lessons of a test course, 2026-12-25), and over a third of that was the agent rereading its own context. Splitting the work into three agents for research, writing and checking looked like the obvious saving. Worked through with the recorded numbers of one lesson, it saves about 8%, because each new agent has to load the skill, the plan and an example again. It also adds two handovers where details can get lost. So one agent makes the whole lesson.

The smaller savings we did take: a mid-sized model as the fresh reader, a second reading limited to changed steps, no waiting while the reader works, and loading only the needed part of long sources. In a test with six earlier mistakes put back into a lesson, a mid-sized and a large model each found about the same number: three, and a fourth in part. Both missed one completely, so a fresh reader doesn't replace checking against the plan.

Weighted means by relative price: output x5, cache write x1.25 to x2, cache read x0.1.

The next lesson (transactions, 25 details, 5,500 words) used 1.2 million, readers included. That's a fifth below the average of the first three and a tenth below the cheapest. One lesson can't show how much of it came from these changes.
