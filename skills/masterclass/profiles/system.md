# Profile: system

For things you run, build with or operate: databases, networks, cloud services, frameworks, tools.

**Trace it.** For each mechanism follow one real request, write or packet from start to finish. At each stop: which component decides, using what state, what's written where, what the client has been told so far. Then follow the way back, and say what evidence you'd see: a log line, a file, a counter.

**Down to the disk or wire.** From level 2, show what the thing looks like where it lives: files and their names, record layout, message fields, the order of operations. "The system handles this" always gets a how.

**Practise on the real thing.** The learner runs it, on their own machine or a lab, never on an employer's or client's system. The first time a machine or tool is used, the lesson includes its setup. Say beforehand what a step changes, what it costs and how to undo it. Say which commands you ran yourself.

**Explain every new setting or option:**

| Setting | What it means | Why here | If you leave it out |
|---|---|---|---|

The last column says whether a default is used, an error appears, or there's a silent risk. Take it from the documentation or a test. Stop once the learner has used it correctly in two lessons, and list it in `NOTES.md`.

**Break it.** Where the topic allows, give a fault as a script the learner runs unread, using only what's been taught. They write a hypothesis, then look for evidence. Quote error messages only from a real run or the source code.

**Compare**, where the core calls for it, on mechanism: what each product does at the same moment, what that costs, and which workload it suits. Use the same criteria for each, and be fair to all of them.

**Closing a module:** draw the main path from memory, fix an unannounced fault with evidence, defend a choice to a sceptical client.
