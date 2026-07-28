# About This Project

![Project Toast cover](../../images/06_project_toast_01_cover.png)

This project builds an accessible Toast notification system from scratch. It combines controlled forms, immutable collection updates, component composition, Context, Effects, custom Hooks, keyboard behavior, and live-region semantics.

## What a toast is

A toast is a short, non-blocking status message that appears near the edge of an interface. It differs from a dialog in two important ways:

1. A dialog requests immediate attention and may move or trap focus. A toast reports a status without interrupting the user's current task.
2. Several toasts may coexist in a queue or stack, while applications generally present one modal dialog at a time.

Use a toast for information that is safe to ignore temporarily, such as “File uploaded” or “Settings saved”. If a decision or response is required, use a persistent interface such as an alert dialog instead. Time-limited content must not be the only way to complete an important action.

## Project progression

The starter repository contains the layout and CSS. Six exercises add the behavior:

1. Bind the message and variant controls to React state.
2. Turn the static markup into a configurable `Toast` component.
3. Model multiple notifications as an immutable collection.
4. Move application-wide toast state into a Provider.
5. Add keyboard and screen-reader support.
6. Extract the keyboard listener into a reusable custom Hook.

Each exercise has acceptance criteria, focused hints, and a written solution. Try the exercise first, use a hint to narrow the problem, and then compare your implementation with the solution. When two implementations differ, explain which state owner, component boundary, or accessibility requirement motivated each choice.

## Building from scratch versus using a library

Implementing the component manually is valuable for learning, but production teams should evaluate maintained primitives before shipping their own. Libraries such as [Radix Toast](https://www.radix-ui.com/primitives/docs/components/toast) already handle details including announcement sensitivity, focusable actions, pause behavior, swipe gestures, and keyboard access.

Whether the final product uses a library or a custom implementation, the same principles apply:

- notifications should not steal focus;
- screen-reader announcements must match urgency;
- every dismiss or action control needs an accessible name;
- queued items need stable identity;
- timers and global listeners require cleanup;
- critical actions must not disappear before users can complete them.
