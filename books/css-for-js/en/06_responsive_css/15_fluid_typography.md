# Fluid Typography

Fluid typography interpolates a size across a range instead of jumping between several breakpoint values:

```css
h1 {
  font-size: clamp(2rem, 1.25rem + 3vw, 4rem);
}
```

`2rem` is the lower bound, `1.25rem + 3vw` is the fluid preferred value, and `4rem` is the upper bound. Inside `clamp()`, a full math expression does not need an extra nested `calc()`.

A raw viewport value is unsafe:

```css
/* Avoid an unbounded relationship. */
h1 {
  font-size: 6vw;
}
```

On a narrow viewport it can approach body-text size:

![An oversized heading formula becoming too small on a very narrow screen](../../images/06_responsive_css_15_01_a_screenshot_of_the_playground_above_on_a_very_small_screen.png)

On an ultrawide viewport it can become enormous. Bounds express the typographic range deliberately.

## Preserve user scaling

The preferred expression should include a font-relative term, and the bounds should use relative units:

```css
.display-title {
  font-size: clamp(2.25rem, 1.5rem + 3.5vw, 5rem);
}
```

The `vw` component reacts to viewport width. The `rem` components react to the root font size, and page zoom changes both the apparent text size and the CSS-pixel viewport. No formula guarantees accessibility by itself: test browser zoom, text-only zoom where available, a larger default font size, narrow reflow, and translated strings.

The [WCAG resize-text requirement](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) expects text to reach 200% without loss of content or functionality. Also verify reflow at high zoom; a mathematically larger font is not useful if it is clipped by a fixed-height container.

## Use the technique selectively

Fluid sizing is most useful for display headings, large numeric values, and generous spacing whose visual role changes with the composition. Stable body text usually needs a readable relative size and controlled line length, not viewport interpolation.

Prefer discrete sizes when the type scale has intentional steps, when a component changes layout at the same threshold, or when exact alignment matters. Fluid values reduce abrupt jumps; they do not replace hierarchy, design judgment, or testing.

Old workarounds that forced Safari to recalculate `clamp()` with a dummy viewport declaration are no longer part of a modern implementation. Remove such hacks unless a currently supported browser version still reproduces the bug and the workaround has a documented test.
