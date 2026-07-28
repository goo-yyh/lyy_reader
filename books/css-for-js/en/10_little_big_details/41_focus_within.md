# `:focus-within`

`:focus-within` matches an element when the element itself or one of its descendants has focus. It lets a group respond to internal focus without copying that state into JavaScript.

## Highlighting a form field

Keep the label, control, hint, and error in one wrapper:

```html
<div class="field">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email">
  <p class="hint">We will send the receipt here.</p>
</div>
```

```css
.field {
  padding: 0.75rem;
  border: 2px solid var(--border);
  border-radius: 0.75rem;
}

.field:focus-within {
  border-color: var(--focus-ring);
  background: var(--focused-surface);
}

.field input:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}
```

The group gains context, while the input keeps its precise focus indicator. Removing the input outline would become ambiguous if the group later gained another focusable control.

## Keeping a composite region visible

A navigation region can stay open while keyboard focus moves through its descendants:

```css
.menu__panel {
  visibility: hidden;
  opacity: 0;
}

.menu:hover .menu__panel,
.menu:focus-within .menu__panel {
  visibility: visible;
  opacity: 1;
}
```

This CSS can support a simple hover-and-focus disclosure, but it does not provide complete menu behavior. A button should expose expanded state, Escape should close the panel when appropriate, and focus order must remain logical. CSS state is not a replacement for interaction semantics.

## `:focus-within` versus `:has()`

`:focus-within` is ideal when any focused descendant should trigger the same group state:

```css
.toolbar:focus-within {
  border-color: var(--focus-ring);
}
```

Use `:has()` when the exact descendant or focus heuristic matters:

```css
.toolbar:has(button:focus-visible) {
  border-color: var(--focus-ring);
}
```

The second rule does not match merely because a text input or link inside the toolbar has focus.

`:focus-within` follows focus, not focus-visible heuristics. Pointer focus can therefore activate a group style even when the browser does not show a keyboard-style ring. Treat the group treatment as context and keep a visible indicator wherever the focused control needs one.

## Testing

- Tab into, through, and out of the group in both directions.
- Click each focusable descendant.
- Add a second control and confirm the focused item is still identifiable.
- Test shadow DOM or embedded widgets if the component uses them.
- Confirm hidden panels do not leave unreachable or invisible focus targets.

Use `:focus-within` to reflect focus, not to move it. Initial focus, focus trapping, and returning focus after a dialog closes remain JavaScript and component-behavior responsibilities.
