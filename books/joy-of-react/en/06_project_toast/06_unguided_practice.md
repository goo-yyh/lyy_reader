# Unguided Practice

Guided exercises teach a known path. Unguided practice asks you to define the goal, split the work, research unfamiliar APIs, and decide whether the result is correct. Both modes are necessary: use guidance to build a foundation, then apply that foundation to a problem whose solution is not already visible.

## Extend the Toast system

The current project is a strong base for deeper practice. Add one feature at a time and write acceptance criteria before implementation.

### Lifecycle and queue behavior

- Automatically dismiss non-critical notifications after a configurable duration.
- Pause the remaining duration while a Toast or its action has hover or keyboard focus.
- Limit the visible stack and define what happens to overflow.
- Deduplicate repeated messages without losing genuinely distinct events.
- Preserve stable IDs and correct exit animations when items are removed.

Timers require cleanup. Store enough state to resume correctly instead of restarting an arbitrary full duration after every pause.

### Actions and persistence

- Add an “Undo” action whose consequence remains available somewhere persistent.
- Keep errors visible until explicitly dismissed.
- Provide a notification history panel.
- Decide which events should use a polite announcement and which are urgent enough to interrupt.

Do not put an essential decision only inside a short-lived Toast. If the user must respond, use a persistent control or an alert dialog.

### Architecture and quality

- Render the shelf through a portal so it is not clipped by an ancestor.
- Replace several related state updates with a reducer and explicit events.
- Split state and commands into separate Context values if profiling shows broad re-renders.
- Add component tests for create, dismiss, Escape, repeated messages, and live-region markup.
- Respect `prefers-reduced-motion` in enter and exit animations.
- Verify the component with keyboard navigation and at least one screen reader.

Compare your implementation with a maintained primitive such as [Radix Toast](https://www.radix-ui.com/primitives/docs/components/toast). The goal is not to copy its source, but to discover requirements your first design overlooked.

## Build a related component

Choose a UI pattern that exercises one new skill:

- an inline status banner that remains in document flow;
- a progress notification for long-running work;
- a confirmation dialog for destructive actions;
- a command palette with focus management;
- a tooltip that works with hover, focus, touch, and dismissal.

Start from the relevant [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) when a documented pattern exists. Complex widgets require more than visual styling: keyboard interaction, focus ownership, labeling, and announcement behavior are part of the component contract.

## Build a small product

Pick a problem you actually care about and keep the first version narrow. Examples include:

- a reading queue with tags and local persistence;
- a household inventory with low-stock notifications;
- a practice tracker with weekly summaries;
- a file-processing dashboard with progress and retry states.

Write three to five user-visible outcomes, implement the smallest end-to-end slice, and then use real interaction to decide what to improve. This exposes gaps that isolated exercises rarely reveal: data modeling, loading and error states, routing, persistence, accessibility, and deployment.

## A deliberate practice loop

1. Define observable acceptance criteria.
2. Build the smallest version without looking for a complete solution.
3. Record the exact point where progress stops.
4. Research that specific concept using primary documentation.
5. Finish the feature, then explain why the solution works.
6. Rebuild the difficult part later without notes.

Difficulty is useful only when it produces feedback. If a problem is too large to diagnose, reduce it to one component, one state transition, or one browser behavior.

## Starting a fresh React project

For a lightweight client-rendered project, Vite can scaffold the setup:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

Use a supported Node.js LTS release and follow the current [Vite getting-started guide](https://vite.dev/guide/). For applications that need routing, server rendering, or server data mutations, evaluate a React framework rather than assembling those capabilities ad hoc.
