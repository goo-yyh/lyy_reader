# Text Selection Colors

Selected text is represented by a highlight pseudo-element rather than an ordinary DOM box. Style it with `::selection`:

```css
::selection {
  color: hsl(230deg 45% 15%);
  background: hsl(52deg 100% 68%);
}
```

Only a limited set of properties applies to selection highlights. Color, background color, and text-decoration-related properties are appropriate; layout properties such as padding and margin do not create a larger selection box.

Keep the treatment recognizable. Selection is useful feedback for copying, editing, and tracking a drag gesture, so foreground and background need clear contrast.

## Different surfaces

A single pair of colors may work on a light article but feel wrong inside a dark code sample. Define semantic custom properties on the originating elements and consume them in one shared selection rule:

```html
<article class="paper">
  <p>Select this paragraph on a light surface.</p>

  <pre class="code-sample"><code>Select this code on a dark surface.</code></pre>
</article>
```

```css
:root {
  --selection-foreground: hsl(230deg 45% 15%);
  --selection-background: hsl(52deg 100% 68%);
}

.code-sample {
  --selection-foreground: white;
  --selection-background: hsl(270deg 75% 48%);

  color: hsl(210deg 20% 92%);
  background: hsl(225deg 24% 14%);
}

::selection {
  color: var(--selection-foreground);
  background: var(--selection-background);
  text-shadow: none;
}
```

Custom properties are resolved from the element whose content is selected. This lets nested regions change tokens without duplicating `::selection` rules for every descendant.

Avoid `*::selection` as a blanket reset. Highlight pseudo-elements have their own inheritance model, and a universal selector can prevent useful highlight inheritance. A bare `::selection` rule establishes a global default while allowing scoped overrides.

## Accessibility

Custom selection color is optional decoration. Preserve the user agent's defaults when the design cannot guarantee an improvement.

- Test selected normal text, links, code, and disabled-looking content.
- Check both the selected foreground/background pair and the highlight's visibility against the surrounding surface.
- Remove text shadows that reduce clarity inside the highlight.
- Do not make selected text transparent or indistinguishable.
- Verify light, dark, high-contrast, and forced-color modes.

Allow forced colors to use system highlight colors:

```css
@media (forced-colors: active) {
  ::selection {
    color: HighlightText;
    background: Highlight;
  }
}
```

Selection behavior varies on touch devices and inside native form controls. Treat the style as progressive enhancement: copying and text selection must work even when the browser ignores the custom colors.
