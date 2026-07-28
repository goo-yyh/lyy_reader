# Focus as Interface State

Focus identifies the element that will receive the next keyboard action. It also anchors many screen-reader, switch-control, voice, and browser interactions.

Pointer position cannot substitute for focus. Someone navigating with Tab, arrow keys, a switch, or a script-triggered dialog needs a visible and predictable location.

## Four responsibilities

A robust interface treats focus as four related concerns:

1. **Order:** DOM order should produce a logical forward and backward sequence.
2. **Visibility:** the focused control needs a clear indicator on every surface.
3. **Movement:** scripts move focus only when an interaction changes context.
4. **Restoration:** when a temporary context closes, focus returns to a meaningful control.

CSS owns presentation:

```css
:where(a, button, input, select, textarea):focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

HTML owns native semantics and order. JavaScript owns deliberate movement for dialogs, menus, inserted errors, and other stateful interactions.

## Avoid common failures

- Do not globally remove outlines.
- Do not use positive `tabindex` values to rearrange a visually disordered DOM.
- Do not focus every newly rendered message.
- Do not leave focus inside hidden, inert, or removed content.
- Do not let sticky headers or clipped wrappers cover the indicator.
- Do not assume focus-visible means only “keyboard user.”

Test the complete flow without touching a pointer, then repeat at high zoom and in forced-color mode.

The next chapters cover [`:focus-visible`](40_focus_visible.md), [`:focus-within`](41_focus_within.md), [focus outline design](42_focus_outlines.md), and the relational [`:has()` selector](44_has.md).
