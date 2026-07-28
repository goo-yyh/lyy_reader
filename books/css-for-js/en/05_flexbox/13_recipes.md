# Flexbox Recipes

These patterns combine the sizing, alignment, and interaction rules from the module. Treat each requirement as an exercise before reading its implementation.

## Holy Grail page layout

The classic layout contains a header and footer around a flexible middle region with navigation, main content, and a related-information sidebar.

```html
<div class="page">
  <header class="site-header">Site header</header>
  <div class="middle">
    <nav class="primary-nav" aria-label="Primary">
      Navigation
    </nav>
    <main class="article">Main content</main>
    <aside class="related">Related information</aside>
  </div>
  <footer class="site-footer">Site footer</footer>
</div>
```

```css
.page {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.site-header,
.site-footer {
  flex: none;
}

.middle {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

.primary-nav,
.related {
  flex: 0 0 12rem;
}

.article {
  flex: 1 1 auto;
  min-width: 0;
}

@media (max-width: 48rem) {
  .middle {
    flex-direction: column;
  }

  .primary-nav,
  .related {
    flex-basis: auto;
  }
}
```

The outer Flex column lets the middle region grow to fill a short viewport while allowing the page to become taller when content requires it. The inner Flex row assigns fixed bases to the rails and remaining space to the article. The breakpoint changes the relationship rather than forcing three unreadably narrow columns.

If the middle region itself must be a fixed-height application viewport with internal scrolling, keep `min-height: 0` and put `overflow: auto` on the intended scrolling child. For an ordinary document page, let the document scroll naturally.

## Sticky sidebar

The default `align-items: stretch` can make a sidebar as tall as its article, leaving no cross-axis travel for sticky positioning. Override the sidebar's alignment:

```html
<section class="article-layout">
  <nav class="article-nav" aria-label="On this page">
    <a href="#one">Section one</a>
    <a href="#two">Section two</a>
  </nav>
  <main class="article">
    <h1>Article title</h1>
    <section id="one">
      <h2>Section one</h2>
      <p>Long article content.</p>
    </section>
    <section id="two">
      <h2>Section two</h2>
      <p>More long article content.</p>
    </section>
  </main>
</section>
```

```css
.article-layout {
  display: flex;
  align-items: stretch;
  gap: 2rem;
}

.article-nav {
  flex: 0 0 14rem;
  align-self: flex-start;
  position: sticky;
  top: 1rem;
  max-height: calc(100dvh - 2rem);
  overflow: auto;
}

.article {
  flex: 1 1 auto;
  min-width: 0;
}
```

`align-self: flex-start` keeps the navigation at its content height. The maximum height and internal overflow prevent a long navigation list from extending beyond the viewport.

Sticky positioning follows the nearest scrolling ancestor. If an ancestor has `overflow: auto`, `scroll`, `hidden`, or `overlay`, inspect which box becomes the sticky scroll container and whether it has enough room to move.

## Center an oversized item

A fixed-width image is easy to center while it fits:

![A 300px cat image centered in a 400px container](../../images/05_flexbox_13_01_a_300px_wide_cat_image_centered_within_a_400px_wide_container.png)

`align-self: center` can keep it geometrically centered even when it is wider than the container:

![A 300px cat image overflowing equally from both sides of a 200px container](../../images/05_flexbox_13_02_a_300px_wide_cat_image_centered_within_a_200px_wide_container_sticking_out_from_both_ends_evenly.png)

```html
<section class="figure">
  <p>This is a cat:</p>
  <img src="/images/cat.jpg" alt="A cat looking at the camera" />
</section>
```

```css
.figure {
  inline-size: 12.5rem;
  display: flex;
  flex-direction: column;
  overflow: visible;
}

.figure img {
  display: block;
  inline-size: 18.75rem;
  max-inline-size: none;
  align-self: center;
}
```

The Flex column's cross axis is the inline axis. Center alignment places the image's center on the container's center, so overflow is shared across both sides.

This pattern requires deliberate visible overflow and may cause horizontal page scrolling near a viewport edge. Use it for intentional art direction, not as a substitute for responsive media. Most content images should instead use `max-inline-size: 100%`.

## Review questions

For each recipe, identify:

1. the flex container and its direct flex items;
2. the main and cross axes at each nesting level;
3. which item contributes the base size;
4. where positive or negative free space goes;
5. which minimum, maximum, overflow, or positioning rule limits the result.

If any answer is unclear, inspect that relationship before adding another declaration.
