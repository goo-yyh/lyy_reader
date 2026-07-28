# Strategies and Mindset

The Wordle project grows through five exercises: input, guess history, board slots, letter evaluation, and the final win/loss state. Each solution is one possible design, not a required file structure.

## Recommended loop

Use the same loop for each exercise:

1. Read the current goal and acceptance criteria in `README.md`.
2. Attempt the implementation independently. If no new progress is made for 15–30 minutes, write down the exact blocker.
3. Review only the relevant hint or solution and compare its state ownership, component boundaries, and data flow with yours.
4. Close the explanation, reconstruct the idea, and verify the behavior in the browser.
5. Save a small Git commit before starting the next exercise so a regression is easy to locate and undo.

This alternates active problem solving with reflection. The time box is not a speed target; it prevents repeating the same unsuccessful attempt without gathering new evidence.

## Choose a suitable strategy

The recommended loop can be adapted:

1. **Guided reconstruction:** read one solution step, hide it, and implement the idea before continuing.
2. **Independent design:** treat the README as requirements and choose your own component structure, names, and implementation order.
3. **Understand, then reproduce:** read one complete solution, close it, and rebuild from memory; reopen only the part that blocks you.

Do not treat copying the final code as completion. A stronger test is whether you can explain why each state value has its owner, how the data moves, and why a submission produces the expected render.

## Growth mindset

Combining several React concepts for the first time should be challenging. A failed attempt can expose a mistaken model and make the corrected explanation easier to retain.

When stuck, replace “I cannot solve this” with narrower questions:

- Which data determines the current screen?
- Which values change through interaction and therefore need state?
- Which nearest component needs to coordinate all consumers of that state?
- Can the static structure render correctly before interaction is added?
- What evidence do the browser console, React DevTools, or a minimal reproduction provide?

## Stretch goals

After the five core exercises, two useful extensions are:

1. Add an on-screen keyboard and derive each key's best-known status from submitted guesses.
2. Add a restart action that chooses a new answer and resets all game state together.

Other extensions include streak history, hard mode, more descriptive accessibility announcements, and dictionary validation. Define the new state and acceptance criteria before modifying the existing components.
