# A second agent checks the risky claims

The agent that wrote a lesson was also the only one that checked its facts. In a test course, the first versions of three lessons in a row each had a factual error. All three came out because a fresh reader, who tests clarity, happened to stumble over them. A learner can't notice such an error.

So a new agent opens the sources and tries to prove the risky claims wrong, before the fresh reader reads. It gets only claims that do harm when they're wrong, because checking every sentence would cost much more and find mostly small things. The fresh reader can't do this job as well: it may use nothing it knows from elsewhere, and a fact checker has to look elsewhere.

This doesn't change ADR 0007. One agent still researches and writes the lesson, and no part of the writing is handed over. The cost: one more agent for each lesson.

First test (2026-12-25), on a copy of one of those lessons with four planted errors: the checker found all four, including the one that wasn't on its list. It also found a missing exception that four earlier readings had passed over. A second checker found that our own new case couldn't happen as written. Each used about 105,000 tokens. That's one lesson about a system with public source code; for subjects with weaker sources we don't know yet.
