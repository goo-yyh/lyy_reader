# Ordering

Flex items begin in source order. Flexbox can change their visual order, but it does not rewrite the document, speech, or sequential keyboard order.

That distinction is the central rule of this lesson: **put content in a logical source order first**.

## Reverse directions

`row-reverse` and `column-reverse` swap the main-start and main-end directions:

```css
.items {
  display: flex;
  flex-direction: row-reverse;
}
```

In a left-to-right horizontal writing mode, a reversed row starts on the right. In a right-to-left document, the physical result is different because `row` already follows the reversed inline direction.

Reversal changes more than the sequence in which boxes appear: it also changes which side is main-start. As a result, `justify-content: flex-start` follows the new start edge.

Do not combine reverse direction with extra alignment declarations merely to simulate an arbitrary permutation. If the intended sequence is meaningful, fix the HTML.

## The order property

Every flex item starts with `order: 0`. Items are placed into integer groups from the lowest value to the highest; items with the same value keep source order:

```css
.featured {
  order: -1;
}

.deferred {
  order: 2;
}
```

`order` changes visual layout and order-modified painting order. It does not change:

- DOM order;
- screen-reader reading order;
- sequential focus order;
- copy/paste and many nonvisual representations.

A keyboard user can therefore see focus jump around the page if interactive items are visually reordered. The Flexbox specification explicitly warns against using `order` or reversed directions as a substitute for correct source order.

Use visual reordering only when the underlying sequence remains equally meaningful—for example, moving a decorative badge—or when you have tested and accepted the consequences for every presentation.

The [MDN guide to ordering flex items](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Ordering_items) demonstrates this source-order and visual-order disconnect.

## wrap-reverse

`flex-wrap: wrap-reverse` swaps the cross-start and cross-end sides used to stack flex lines. It does not reverse the items inside each line and does not change source order.

Like other visual reordering tools, it should express a presentation choice, not repair semantics.

## Exercise: Table of contents

The design places article content on the left and its table of contents on the right:

![Article content on the left and a table of contents on the right](../../images/05_flexbox_10_01_a_screenshot_of_a_common_blog_post_layout_with_the_contents_on_the_left_and_a_table_of_contents_on_the_right.png)

If the table of contents is intended as an early navigation aid, put it before the article in HTML:

```html
<div class="article-layout">
  <aside>
    <nav aria-labelledby="toc-heading">
      <h2 id="toc-heading">Table of Contents</h2>
      <ol>
        <li><a href="#one">Heading One</a></li>
        <li><a href="#two">Heading Two</a></li>
        <li><a href="#three">Heading Three</a></li>
      </ol>
    </nav>
  </aside>

  <main>
    <h1>Article title</h1>
    <h2 id="one">Heading One</h2>
    <p>Article content.</p>
    <h2 id="two">Heading Two</h2>
    <p>More article content.</p>
    <h2 id="three">Heading Three</h2>
    <p>Final article content.</p>
  </main>
</div>
```

```css
.article-layout {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.article-layout main {
  min-width: 0;
}

.article-layout aside {
  flex: none;
}

@media (min-width: 48rem) {
  .article-layout {
    flex-direction: row-reverse;
    align-items: flex-start;
  }

  .article-layout main {
    flex: 1 1 auto;
  }

  .article-layout aside {
    flex: 0 0 14rem;
  }
}
```

On narrow screens, source and visual order both place the table of contents first. On wide screens, `row-reverse` places the first source item at the right, producing the pictured design.

This solution intentionally creates a desktop mismatch: keyboard focus starts in the table on the right and then moves to the article on the left. That may be less understandable than placing the table on the left. CSS cannot preserve both a right-side visual position and a matching left-to-right source sequence. Treat this as a product decision, test it with keyboard and assistive technology, and change the visual design when the mismatch causes confusion.
