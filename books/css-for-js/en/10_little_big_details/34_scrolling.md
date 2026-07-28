# Scrolling as a System

Scrolling connects layout, input, focus, history, and rendering performance. The safest approach is to preserve native scrolling and improve the surrounding conditions.

A box becomes a scroll container when its overflow behavior and content size create a scrollable overflow area:

```css
.results {
  max-block-size: 24rem;
  overflow: auto;
}
```

Before adding scroll behavior, answer:

- Should the document scroll, or should this region own an independent position?
- Is the overflow expected on the inline axis, block axis, or both?
- Can keyboard and touch users discover and reach the region?
- Will sticky content, focus rings, or popovers be clipped?
- Who restores the position after navigation or a dynamic update?

## Prefer native primitives

Use the smallest tool that expresses the need:

- Fragment links for destinations.
- `scroll-margin` and `scroll-padding` for fixed-header offsets.
- `scroll-behavior` for optional smooth navigation.
- Scroll Snap for meaningful alignment points.
- `scrollbar-gutter` to reserve classic-scrollbar space.
- `overscroll-behavior` to control boundary propagation in nested scrollers.
- `IntersectionObserver` rather than continuous scroll polling for visibility thresholds.

Do not replace wheel, touch, or keyboard physics with custom interpolation. Different input devices have different momentum and precision, and users rely on their operating-system settings.

## Stable content matters most

Reserve space for images, fonts, async panels, and ads so the reading position does not jump. Keep focus visible when an off-screen control is brought into view. Respect reduced motion when programmatically moving the viewport.

Measure performance on representative devices. A sticky element, large backdrop filter, or JavaScript handler can make a layout that looks correct feel slow during scrolling.

The following chapters cover [Smooth Scrolling](35_smooth_behavior.md), [Scroll Snapping](36_scroll_snapping.md), [Scrollbar Styling](37_scrollbar_colors.md), and [Stable and Efficient Scrolling](38_scroll_optimization.md).
