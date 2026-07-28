# Floats for Text Wrapping

Modern page layout normally belongs to Grid or Flexbox. The remaining specialty of `float` is letting inline content wrap around a figure, callout, or decorative shape.

## What a float does

A floated box is shifted toward one side of its containing block. Following inline content flows around its margin box, while later block boxes continue to participate in normal flow. Because the float does not contribute to its parent's height in the usual way, an otherwise empty parent can appear to collapse.

```html
<article class="story">
  <figure class="portrait">
    <div class="portrait-art" aria-hidden="true"></div>
    <figcaption>Project lead</figcaption>
  </figure>

  <p>
    This paragraph wraps around the figure. Once the text reaches the
    bottom of the figure, it resumes using the full available width.
  </p>
</article>

<style>
  .story {
    display: flow-root;
    max-inline-size: 42rem;
  }

  .portrait {
    float: left;
    float: inline-start;
    inline-size: 9rem;
    margin: 0 1rem 0.75rem 0;
    margin-inline: 0 1rem;
  }

  .portrait-art {
    aspect-ratio: 1;
    border-radius: 50%;
    background: linear-gradient(135deg, coral, rebeccapurple);
  }
</style>
```

The physical `left` declaration is a fallback; the later logical value `inline-start` follows the writing direction when supported. Logical margins keep the gap on the text-facing side in both left-to-right and right-to-left layouts.

## Shape the wrapping contour

By default, text wraps around the float's rectangular margin box. `shape-outside` can replace that contour with a circle, ellipse, polygon, or image alpha shape. It affects wrapping only; use `clip-path` or `border-radius` separately when the visual box should match.

```html
<section class="profile">
  <div class="avatar-shape" aria-hidden="true"></div>
  <p>
    The text follows a circular contour instead of the element's square
    border box. Shape margin adds breathing room around the contour.
  </p>
</section>

<style>
  .profile {
    display: flow-root;
    max-inline-size: 38rem;
  }

  .avatar-shape {
    float: left;
    float: inline-start;
    inline-size: 10rem;
    block-size: 10rem;
    margin-inline-end: 1rem;
    border-radius: 50%;
    shape-outside: circle(50%);
    shape-margin: 0.5rem;
    background: radial-gradient(circle at 35% 30%, gold, tomato 70%);
  }
</style>
```

`shape-outside` applies only to floated elements and needs a determinable size. If an image supplies the shape, declare its dimensions so layout does not change after it loads.

## Contain and clear floats

`display: flow-root` creates a new block formatting context. It makes the container enclose its floats without clipping shadows or focus outlines, so it is the preferred containment technique for new code.

Use `clear` when a following element must begin below earlier floats:

```css
.next-section {
  clear: both;
}
```

You may encounter a clearfix in older code. It solves the same containment problem by inserting a block after the floated content:

```css
.clearfix::after {
  display: block;
  clear: both;
  content: "";
}
```

Keep a clearfix when maintaining a legacy component, but prefer `flow-root` for a new one because it expresses the intent directly.

## Reading order and responsive behavior

Floating changes visual placement, not DOM order. Put the figure near the paragraph it describes so keyboard and assistive-technology reading order remains meaningful.

Long words, narrow columns, and large figures can leave an unusably thin strip of text. Remove the float when space is limited:

```css
@media (max-width: 32rem) {
  .portrait,
  .avatar-shape {
    float: none;
    margin: 0 auto 1rem;
  }
}
```

## Practice: responsive pull quote

Create a pull quote that floats at the inline end on wide screens, is contained by its article, and returns to normal flow on narrow screens.

### Solution

```html
<article class="report">
  <aside class="pull-quote">
    Small layout details can make long text easier to scan.
  </aside>
  <p>
    A float is appropriate here because the surrounding prose should wrap
    around the quotation. The quotation remains next to the paragraph it
    summarizes in the document order.
  </p>
</article>

<style>
  .report {
    display: flow-root;
    max-inline-size: 44rem;
  }

  .pull-quote {
    float: right;
    float: inline-end;
    inline-size: min(16rem, 45%);
    margin: 0 0 1rem 1.25rem;
    margin-inline: 1.25rem 0;
    padding-inline-start: 1rem;
    border-inline-start: 0.25rem solid rebeccapurple;
    color: rebeccapurple;
    font: 700 1.15rem/1.4 system-ui;
  }

  @media (max-width: 32rem) {
    .pull-quote {
      float: none;
      inline-size: auto;
      margin: 0 0 1rem;
    }
  }
</style>
```

The article's `flow-root` contains the quote, logical properties follow the writing direction, and the media query prevents the quote from squeezing text on small screens.
