# Backdrop Filters

`filter` changes an element's own rendered pixels. `backdrop-filter` processes the pixels visible **behind** an element and then composites the element above the result.

A translucent sticky header is a common use:

```html
<header class="site-header">
  <a href="/">Reader</a>
  <nav aria-label="Primary">…</nav>
</header>

<main>…</main>
```

```css
.site-header {
  position: sticky;
  inset-block-start: 0;
  z-index: 10;

  color: hsl(220deg 30% 12%);
  background: hsl(0deg 0% 100% / 0.78);
  border-block-end: 1px solid hsl(220deg 20% 20% / 0.12);
  backdrop-filter: blur(12px) saturate(120%);
}
```

The background must allow some of the backdrop to show through; an opaque fill would hide the filtered pixels. The semi-transparent fill is also an important fallback and keeps text readable over varied content.

## Progressive enhancement

Design the component so it works without the filter, then enhance it:

```css
.glass-panel {
  background: hsl(0deg 0% 100% / 0.92);
}

@supports (backdrop-filter: blur(1px)) {
  .glass-panel {
    background: hsl(0deg 0% 100% / 0.68);
    backdrop-filter: blur(16px);
  }
}
```

Do not make contrast depend on blur alone. Test the panel over the lightest, darkest, and busiest permitted backdrops, and test increased contrast, forced colors, and transparency-related accessibility settings where the product supports them.

## Multiple filters and visual boundaries

Like `filter`, the property accepts a list applied from left to right:

```css
.glass-panel {
  backdrop-filter:
    blur(14px)
    saturate(125%)
    brightness(105%);
}
```

Subtle combinations usually work better than large hue rotations or contrast changes that distort the underlying content. A border, shadow, or tonal fill helps communicate the panel's edge even when the backdrop is visually quiet.

`backdrop-filter` participates in compositing and creates a stacking context when its value is not `none`. That can affect descendant `z-index` relationships. Keep overlays in an intentional stacking system rather than escalating arbitrary `z-index` values.

## Performance

Backdrop filters can be expensive because pixels behind the element must be sampled and recomposited as content changes. Cost grows with the filtered area, blur radius, animation, and number of overlapping layers.

- Filter the smallest practical region.
- Avoid animating a large blur radius while the page scrolls.
- Reduce overlapping translucent layers.
- Test scrolling on representative low-power and mobile devices.
- Provide an opaque or lightly translucent fallback when performance is poor.

The goal is legibility and depth, not maximum blur. A stable, high-contrast panel is more useful than an elaborate glass effect that makes scrolling or reading harder.
