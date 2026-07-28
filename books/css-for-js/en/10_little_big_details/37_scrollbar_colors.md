# Styling Scrollbars

A scrollbar communicates two things: an area can scroll, and the thumb shows the visible region's approximate position and size. Custom styling must preserve both signals.

The main parts are:

- The **track**, which represents the full scrollable range.
- The **thumb**, which moves along the track.

The operating system and browser may use a classic scrollbar that consumes layout space or an overlay scrollbar that appears temporarily above content. Width, visibility, and interaction can also depend on input hardware and user settings. Never position content by assuming a particular scrollbar thickness.

## Start with native color adaptation

If the application supports light and dark themes, `color-scheme` may be all that is needed:

```css
:root {
  color-scheme: light dark;
}

[data-theme='light'] {
  color-scheme: light;
}

[data-theme='dark'] {
  color-scheme: dark;
}
```

This lets the user agent choose native controls, including scrollbars, that fit the active scheme.

## Standard scrollbar properties

Use `scrollbar-color` for a subtle, intentional color adjustment:

```css
.sidebar {
  overflow: auto;
  scrollbar-color:
    hsl(220deg 12% 55%)
    hsl(220deg 18% 16%);
}
```

The first color styles the thumb; the second styles the track. Keep the thumb clearly distinguishable from the track and surrounding content.

`scrollbar-width` accepts keyword values:

```css
.sidebar {
  scrollbar-width: thin;
}
```

Use `thin` only when the container remains easy to operate with a pointer. Avoid `none` for an ordinary scroll region: hiding the scrollbar removes an important affordance and can make drag-based scrolling impossible for some users.

## Legacy pseudo-elements

Some engines expose non-standard `::-webkit-scrollbar*` pseudo-elements. They can provide a fallback or finer styling, but they are not a substitute for the standard properties:

```css
@supports selector(::-webkit-scrollbar-thumb) {
  .sidebar::-webkit-scrollbar {
    inline-size: 0.75rem;
    block-size: 0.75rem;
  }

  .sidebar::-webkit-scrollbar-track {
    background: hsl(220deg 18% 16%);
  }

  .sidebar::-webkit-scrollbar-thumb {
    background: hsl(220deg 12% 55%);
    border: 0.2rem solid hsl(220deg 18% 16%);
    border-radius: 100vmax;
  }

  .sidebar::-webkit-scrollbar-thumb:hover {
    background: hsl(220deg 12% 68%);
  }
}
```

Changing native appearance can make a scrollbar less familiar. Keep the shape conventional and the visual treatment restrained. Apply styles to the intended scroll container rather than every scrollbar on the page.

## Accessibility and testing

- Keep sufficient contrast between thumb and track, and between the track and adjacent surface.
- Do not use color as the only clue that the thumb is interactive.
- Preserve a practical pointer target.
- Test keyboard scrolling, wheel input, touch, and thumb dragging.
- Test both short and very long content; the thumb can become much smaller.
- Test light, dark, forced-color, overlay-scrollbar, and classic-scrollbar modes.

Allow forced-color mode to use system choices:

```css
@media (forced-colors: active) {
  .sidebar {
    scrollbar-color: auto;
  }
}
```

Mobile and overlay scrollbar implementations may ignore some styling or show it only during interaction. That is acceptable. Scrollbar customization should remain a progressive enhancement; the content must stay discoverable and usable when the user agent keeps its native appearance.
