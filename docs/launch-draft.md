# Launch post draft (not sent)

Status: DRAFT. Nothing here has been posted. Posting needs the owner's approval.

## Channel 1: Hacker News (Show HN)

**Title:** Show HN: Commitbench - turn your own git history into a benchmark for coding agents

**Body:**

Public coding benchmarks tell you how a model does on well-known open-source Python repos. They do not tell you whether switching models, or editing your AGENTS.md, makes an agent better on your code.

commitbench builds that test from your own history. It finds recent commits that changed both source and tests, treats each as a task, and checks that the bug reproduces: the parent commit plus the new tests must fail, and the fix commit must pass. Then it runs two agent commands, A and B, on each task and grades them with the tests the agent never saw.

The part I spent the most time on is stopping agents from cheating. An agent with a shell will happily run `git log --all` and read the fix. So each task runs in a workspace exported with `git archive` into a fresh one-commit repo: no remotes, no tags, no reflogs, and a check before every run that the fix commit is not reachable.

It has no runtime dependencies (Node 24 built-ins only) and works with any agent you can start from a command line.

`npx commitbench --demo` runs the whole loop on three fixture bugs with two scripted stand-in agents, so you can see the scorecard without spending tokens.

Limits: it needs commits that include tests, it uses your local environment rather than per-task containers, and a small number of tasks gives you a noisy signal, so treat a 1-task difference with care.

Repo: https://github.com/flipcyde101/commitbench (MIT)

## Channel 2: r/LocalLLaMA or r/ChatGPTCoding (short form)

**Title:** A/B test coding agents on your own repo's past bug fixes

First three paragraphs plus the repo link.

## Channel 3: LinkedIn (portfolio angle)

"Is the new model better?" is the wrong question. "Is it better on our code?" is the one that matters. commitbench answers it by replaying your own past bug fixes as hidden-test tasks in sandboxes that keep the answer out of reach. Open source, MIT: https://github.com/flipcyde101/commitbench

## Before posting

- Merge the release-polish PR so the README matches the post.
- Have one real A/B result from an actual agent run ready to share (the demo uses scripted variants). That run spends tokens and needs approval.
- Be available for a few hours after posting to answer comments.
