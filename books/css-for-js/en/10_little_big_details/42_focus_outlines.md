# Designing Focus Outlines

An outline is painted around an element without taking up layout space. Unlike a border, adding it does not resize the box or move neighboring content.

```css
.example {
  outline: 3px solid rebeccapurple;
  outline-offset: 3px;
}
```

`outline-offset` moves the outline away from the border edge. A negative offset moves it inward, which can help when an ancestor clips outside paint.

## A resilient focus indicator

Apply custom focus styling through `:focus-visible`:

```css
:where(a, button, input, select, textarea):focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

The ring must remain visible against every adjacent color. A two-color indicator can preserve contrast on mixed surfaces:

```css
.control:focus-visible {
  outline: 3px solid Canvas;
  outline-offset: 2px;
  box-shadow: 0 0 0 5px var(--focus-ring);
}
```

The inner outline separates the control from the outer ring. `Canvas` is a system color that follows the user's environment.

Box shadow alone is not a reliable replacement for outline. Shadows can be clipped, suppressed in forced-color modes, or confused with elevation. Keep an outline as the semantic visual foundation.

## Forced colors

System colors adapt to high-contrast and forced-color themes:

```css
@media (forced-colors: active) {
  .control:focus-visible {
    outline: 3px solid Highlight;
    outline-offset: 3px;
    box-shadow: none;
  }
}
```

Do not force arbitrary brand colors in this mode. The system palette is designed to maintain distinctions the user requested.

## Clipping and rounded controls

An ancestor with `overflow: hidden` or another clip can cut off a ring drawn outside the control. Possible fixes, in order of preference:

1. Remove unnecessary clipping.
2. Put the focus indicator on an unclipped wrapper that reflects the same control.
3. Move the outline inward with a negative `outline-offset`.
4. Add enough internal space to keep the inward ring from covering content.

Do not remove the indicator because clipping makes it inconvenient.

Browsers generally render outlines around rounded geometry, but complex shapes and multi-line inline links can vary. Test the real control rather than assuming it will look like a rectangular design mockup.

## Review criteria

A focus indicator should:

- Be visible on every theme and state.
- Enclose or clearly identify the focused control.
- Remain visible at high zoom.
- Survive scrolling, sticky headers, overlays, and clipping.
- Not rely only on a subtle color shift.
- Distinguish focus from selection, error, and hover states.

Consistency helps, but clarity wins. A native ring is preferable to a polished custom ring that disappears on one surface.
