# Responsive CSS

![Responsive CSS cover](../../images/06_responsive_css_01_cover.png)

A web interface never has a single fixed environment. It may be read on a narrow phone or a wide monitor, in portrait or landscape, with a mouse, keyboard, finger, screen reader, enlarged text, high contrast, reduced motion, or a slow connection.

Responsive CSS is the practice of making one document remain usable across those conditions. It combines several kinds of adaptation:

- **Intrinsic layout:** flexible Grid and Flexbox tracks, wrapping, and sensible minimum and maximum sizes.
- **Viewport queries:** media queries that react to the page's available viewport.
- **Component queries:** container queries that react to the space assigned to a component.
- **User-preference queries:** features such as `prefers-reduced-motion`, `prefers-color-scheme`, and `prefers-contrast`.
- **Fluid values:** relative units and functions such as `min()`, `max()`, `clamp()`, and `calc()`.

The goal is not to make every viewport look identical. It is to preserve reading order, affordances, content, and comfortable interaction while allowing the presentation to change.

Start with resilient document flow. Add a breakpoint only when the content or layout actually stops working, and test the result with zoom, large default text, keyboard navigation, and real mobile hardware.
