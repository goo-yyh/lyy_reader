# Technical Interviews

A technical interview is a constrained work sample. The task may involve algorithms, user-interface implementation, debugging, code review, system design, or a deep discussion of previous work. Ask about the format, duration, environment, allowed resources, and evaluation criteria before preparing.

Solving the prompt matters, but it is rarely the only observable signal. Interviewers can also evaluate how you:

- clarify ambiguous requirements;
- choose a simple starting point;
- divide work into testable steps;
- name assumptions and trade-offs;
- use documentation and feedback;
- detect and recover from mistakes;
- test behavior and communicate remaining risk.

Avoid two extremes: silent implementation and an unfiltered stream of every thought. Give concise checkpoints:

1. Restate the problem and confirm examples.
2. List important inputs, outputs, constraints, and failure cases.
3. Propose a baseline solution before optimizing.
4. Implement one observable slice at a time.
5. Run examples and edge cases.
6. Summarize complexity, accessibility, security, and unfinished work where relevant.

## When you are stuck

State exactly what is known and where the uncertainty begins. Reduce the problem, construct a smaller example, inspect an intermediate value, or compare two possible approaches. If you need a hint, ask a specific question rather than saying only “I don't know.”

A useful recovery sounds like this:

> The state transition works for one item, but moving the second item duplicates data. I suspect the source collection is not being filtered. I will isolate the pure transition function and test the invariant that every ID appears exactly once.

That explanation does not guarantee a positive decision, and hiring rubrics differ. It does, however, make the work inspectable.

## Candidate rights and boundaries

Confirm how take-home work will be used, how much time is expected, and whether accommodations are available. Do not place employer secrets or production credentials in an exercise. If the requested work resembles unpaid production work or the scope changes materially, ask for clarification before continuing.
