# Viewport Units

Viewport units are lengths based on the initial containing block:

- `1vw` and `1vh` are 1% of the large viewport's width and height.
- `1vi` and `1vb` use the document's inline and block axes.
- `1vmin` is 1% of the smaller viewport dimension.
- `1vmax` is 1% of the larger viewport dimension.

Because these are `<length>` values, they can be used in any property that accepts a compatible length—not only width and height:

```css
.poster {
  padding: clamp(1rem, 4vmin, 3rem);
  letter-spacing: min(0.08em, 0.3vw);
}
```

Do not assume that viewport-relative means intrinsically responsive. A value such as `font-size: 5vw` can become unusably small or huge and may interfere with text zoom. Add relative bounds or use a more suitable relationship.

## Mobile viewport height

Mobile browser controls expand and retract, so the visible height changes while the page is open:

![A mobile browser with expanded controls and a smaller visible viewport](../../images/06_responsive_css_11_01_a_screenshot_of_an_iphone_browser_with_the_full_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_635px.png)

![The same browser with retracted controls and a larger visible viewport](../../images/06_responsive_css_11_02_a_screenshot_of_an_iphone_browser_with_minimal_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_750px.png)

CSS provides three viewport-size families:

| Family | Example | Meaning |
| --- | --- | --- |
| Small | `svh` | The viewport with retractable browser UI expanded |
| Large | `lvh` | The viewport with that UI retracted |
| Dynamic | `dvh` | The current viewport, updated as the UI changes |

The legacy `vh` unit maps to the large viewport (`lvh`) for web compatibility. Therefore `100vh` can extend behind expanded browser controls. Choose the behavior the design needs:

```css
.welcome {
  /* Always fit when browser controls are expanded. */
  min-block-size: 100svh;
}

.app-shell {
  /* Track the currently visible viewport. */
  min-block-size: 100dvh;
}
```

Dynamic units can resize during scrolling, so avoid tying large amounts of reading content to an exact `100dvh` height. Prefer `min-block-size` over `block-size` when content must be allowed to grow.

## Width and scrollbars

On platforms with classic scrollbars, `100vw` can be wider than the document's content area because the scrollbar consumes layout space. That can create horizontal overflow.

![A system setting that keeps classic scrollbars visible for testing](../../images/06_responsive_css_11_03_a_screenshot_of_the_macos_settings_showing_a_show_scroll_bars_setting.png)

For an ordinary full-width block, use the containing block:

```css
.full-width {
  inline-size: 100%;
}
```

Reserve a stable gutter when preventing layout shifts from appearing scrollbars is important:

```css
html {
  scrollbar-gutter: stable;
}
```

Do not hide horizontal overflow globally to conceal a `100vw` bug; that can clip focus rings, sticky content, and genuinely scrollable regions. Find the element that exceeds its containing block.

## Practical choices

`vmin` is useful when a shape should follow the shorter viewport axis, while `vmax` can make a pill radius that remains larger than any possible corner:

```css
.avatar {
  inline-size: clamp(4rem, 20vmin, 10rem);
  aspect-ratio: 1;
  border-radius: 50%;
}

.pill {
  border-radius: 100vmax;
}
```

The full set also has `svw`, `lvw`, `dvw`, logical `svi`/`svb` variants, and corresponding `min`/`max` forms. See the [MDN length reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length) for the exact mapping.
