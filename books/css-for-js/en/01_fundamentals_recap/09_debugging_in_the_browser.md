# Debugging in the Browser

Browser developer tools reveal which rules matched, which declarations lost the cascade, and which values the browser ultimately computed. This makes them the fastest way to replace guesses with evidence while debugging CSS.

You can open DevTools by right-clicking and selecting “Inspect element”, or by using the keyboard shortcut:

- On Mac, it's `Command` + `Option` + `I`
- On Windows/Linux, it's `Control` + `Shift` + `I`

> **Inactive declaration hints**
>
> Modern Firefox and Chromium DevTools can flag valid declarations that have no effect in the current layout—for example, `align-items` on a non-flex, non-grid container. Hover the information icon for the missing condition, then confirm the final value in the Computed panel.
