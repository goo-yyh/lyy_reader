# How to Practice Interview Challenges

The following challenges are standalone work samples. Each includes a prompt, acceptance criteria, hints, a complete reference solution, and edge-case discussion. Try the prompt before reading the solution, but use the material as a study guide rather than a scorecard.

## A repeatable session

For a one-hour practice session:

1. **Clarify for five minutes.** Restate behavior and ask what is in scope.
2. **Plan for five minutes.** Identify state, pure logic, effects, and the first test.
3. **Implement for thirty-five minutes.** Work in small, runnable increments.
4. **Test for ten minutes.** Cover the happy path, boundaries, cleanup, and accessibility.
5. **Review for five minutes.** Explain trade-offs and the next improvement.

Adjust the timing to the actual interview. The useful constraint is a visible timebox, not precisely sixty minutes.

## Agree on tools

Before coding, ask whether documentation, search, dependencies, tests, and AI assistance are allowed. In ordinary engineering, these tools are normal; in an interview, the evaluator may be testing a narrower skill. Do not hide tool use.

When practicing alone, attempt a solution from memory first, then use hints in order. If a hint unlocks progress, continue coding instead of immediately reading the final implementation.

## Evaluation rubric

Review the attempt on separate dimensions:

- requirements were clarified and preserved;
- data flow and state ownership are understandable;
- effects have cleanup and race behavior is considered;
- native semantics and keyboard access are preserved;
- errors and empty states are represented;
- examples and edge cases were tested;
- trade-offs and incomplete work were stated accurately.

A sophisticated solution that violates an acceptance criterion is not automatically better than a simple complete one. Likewise, the reference solution is one defensible design, not the only correct answer.

## After each challenge

Write a short retrospective:

- What assumption caused the most rework?
- Which observation revealed the bug?
- What would you test first next time?
- Which concept needs deliberate practice?

This turns an unsuccessful attempt into reusable knowledge and prevents memorizing code without understanding it.
