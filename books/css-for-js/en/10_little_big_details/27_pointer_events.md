# Pointer Hit Testing

The CSS `pointer-events` property controls whether an element can become the target of pointer hit testing. It is related to, but distinct from, the browser's Pointer Events JavaScript API.

With `pointer-events: none`, a visible element is skipped when the browser chooses the target beneath a mouse, pen, or touch point:

```html
<button class="covered-button">Open settings</button>
<div class="visual-overlay" aria-hidden="true"></div>
```

```css
.visual-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    transparent,
    hsl(220deg 50% 10% / 0.2)
  );
}
```

The overlay remains visible, but the button underneath can receive the pointer interaction.

## A non-blocking notification layer

A full-viewport layer is useful for positioning multiple toasts, but its empty area should not block the application:

```html
<button>Continue editing</button>

<section class="toast-layer" aria-label="Notifications">
  <article class="toast" role="status">
    Draft saved.
    <button type="button">Dismiss</button>
  </article>
</section>
```

```css
.toast-layer {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: end center;
  padding: 1rem;
  pointer-events: none;
}

.toast {
  pointer-events: auto;
}
```

The layer's empty space is skipped during hit testing, while the toast and its dismiss button restore `pointer-events: auto`.

An important event detail remains: if a descendant is targeted, its event still travels through the normal capture and bubble path. A listener on `.toast-layer` can therefore observe an event from `.toast` even though the layer itself was not the hit target.

## It is not a disabled state

`pointer-events: none` affects pointer targeting only. It does not necessarily:

- Remove an element from sequential keyboard focus.
- Prevent keyboard activation of an already focusable control.
- Hide content from accessibility APIs.
- Communicate that a control is unavailable.
- Stop code from calling `.click()`.

To disable a native form control, use its `disabled` attribute. To make a subtree temporarily non-interactive, consider `inert` when its focus and accessibility behavior matches the product requirement. For a custom control that uses `aria-disabled="true"`, JavaScript must also prevent activation while preserving the intended focus behavior.

Do not use `pointer-events: none` as the only way to disable a button:

```html
<button type="submit" disabled>
  Saving…
</button>
```

## Debugging unexpected clicks

When a visible control does not respond:

1. Inspect which element is actually under the pointer.
2. Check `pointer-events` on the target and its overlapping siblings.
3. Check stacking contexts and `z-index`.
4. Look for transparent fixed or absolute overlays.
5. Test keyboard access separately.

Use hit-testing changes narrowly. Restructuring an oversized overlay is often simpler, but `pointer-events` is appropriate when the visual layer genuinely needs to cover a larger region than its interactive children.
