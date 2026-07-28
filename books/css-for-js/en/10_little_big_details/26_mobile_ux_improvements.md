# Mobile Interaction Details

Touch input changes the constraints of an interface. A finger is less precise than a mouse pointer, hover may not exist, and operating-system gestures compete with application gestures. Improvements should preserve browser behavior unless the component supplies an equally clear alternative.

## Keep targets comfortably large

Make the interactive element itself large whenever the design permits:

```css
.icon-button {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.75rem;
  min-block-size: 2.75rem;
  padding: 0.5rem;
}
```

The visible icon can remain small while padding enlarges the clickable button. This also gives the focus background and pressed state enough room to be seen.

When a compact visual must remain, a positioned pseudo-element can extend the hit area:

```html
<button class="compact-action" type="button" aria-label="Add bookmark">
  <span aria-hidden="true">★</span>
</button>

<style>
  .compact-action {
    position: relative;
    inline-size: 2rem;
    block-size: 2rem;
  }

  .compact-action::before {
    position: absolute;
    inset: -0.375rem;
    content: "";
  }
</style>
```

![Compact icon with a highlighted hit area extending beyond its visible bounds](../../images/10_little_big_details_26_01_highlighted_button_showing_tap_target.png)

The pseudo-element participates in the button's hit testing, creating a `2.75rem` square target without changing layout. Verify that expanded targets do not overlap; overlapping invisible regions can activate a neighboring control unexpectedly.

## Preserve touch feedback

Some WebKit-based browsers draw a tap highlight over links and controls. It confirms that the tap was received. Change it only when the component has another immediate, visible pressed state:

```css
.pressable {
  -webkit-tap-highlight-color: transparent;
}

.pressable:active {
  transform: translateY(1px);
  filter: brightness(0.92);
}
```

`-webkit-tap-highlight-color` is a vendor-specific enhancement, so the component must remain usable when the declaration is ignored.

## Disable selection narrowly

Long presses and drag gestures can select text. `user-select: none` can be appropriate for the label inside a draggable handle or button, but it should not be applied to whole pages, articles, code samples, or values users may need to copy:

```css
.drag-handle__label {
  user-select: none;
}
```

Selection is a useful browser feature and an accessibility aid. Remove it only from content whose interaction would otherwise be disrupted.

## Do not depend on hover

Hover can supplement a control, but essential actions and explanations must remain available through tap, keyboard focus, or persistent text. Media features can target devices that actually support convenient hover:

```css
@media (hover: hover) and (pointer: fine) {
  .card:hover .card__actions {
    opacity: 1;
  }
}

.card:focus-within .card__actions {
  opacity: 1;
}
```

The `:focus-within` rule keeps actions visible for keyboard users, while touch layouts can render them persistently.

## Test real mobile conditions

Check the interface with:

- one-handed reach and realistic finger placement;
- zoom enabled and text enlarged;
- portrait and landscape orientation;
- a hardware keyboard and screen reader;
- slow rendering or delayed network responses;
- neighboring controls at their expanded hit boundaries.

Device emulation is useful for layout, but it does not reproduce finger occlusion, operating-system gestures, or physical reach. Include at least one real touch device in final interaction testing.
