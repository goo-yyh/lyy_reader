# `:focus-visible`

Focus identifies where keyboard input and many assistive-technology commands will act. It can move through Tab navigation, pointer interaction, scripts, autofocus, or browser behavior.

A visible focus indicator is essential for someone who cannot infer focus from a pointer. Do not remove it merely because the browser's default ring differs from the design.

## Focus is not the same as focus-visible

`:focus` matches the focused element. `:focus-visible` matches when the user agent determines that a visible indicator is needed:

```css
.button:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

The heuristic is intentionally more nuanced than “keyboard versus mouse.” Keyboard navigation generally makes it match, while text inputs may still need an indicator after a pointer click. Scripts that move focus can also preserve the previous interaction's focus-visible state.

Avoid assumptions about the input device. The browser combines element type, navigation history, operating-system preferences, and other signals.

## Preserve a strong default

Modern user-agent styles normally provide a focus indicator when appropriate. Custom CSS is optional:

```html
<a href="/settings">Settings</a>
<button type="button">Save changes</button>
<label>
  Display name
  <input name="displayName">
</label>
```

If the native indicator is visible in every theme, leave it alone. If the product replaces it, the custom state must be at least as clear:

```css
:where(a, button, input, select, textarea):focus-visible {
  outline: 0.2rem solid var(--focus-ring);
  outline-offset: 0.2rem;
}
```

This rule never requires a corresponding `outline: none`. It overrides the indicator only while `:focus-visible` matches. A global reset such as the following removes critical feedback and should not exist:

```css
/* Do not do this. */
*:focus {
  outline: none;
}
```

## Interaction states have different meanings

Do not collapse focus, hover, active, selected, and disabled into one style:

```css
.button:hover {
  background: var(--button-hover);
}

.button:active {
  translate: 0 1px;
}

.button:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

Hover answers “what is under the pointer?” Focus answers “where will the next keyboard action go?” A control can be both at once.

## Testing focus

Test without a pointer:

1. Start at the browser chrome and press Tab into the page.
2. Move forward and backward with Tab and Shift+Tab.
3. Activate controls with Enter or Space as appropriate.
4. Open and close menus and dialogs; verify initial and returning focus.
5. Confirm that sticky regions, clipping, and scrolling never hide the indicator.
6. Repeat in light, dark, zoomed, and forced-color modes.

In JavaScript, `document.activeElement` is useful for debugging:

```js
console.log(document.activeElement);
```

Within shadow DOM or embedded documents, focus has additional boundaries, so inspect the relevant root. Use JavaScript to manage focus only when an interaction changes context; CSS should remain responsible for its visible presentation.
