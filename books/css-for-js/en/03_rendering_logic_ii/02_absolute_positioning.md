# Absolute Positioning

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/02-absolute

So far, all of the elements we've seen are laid out in an orderly fashion, one on top of the other. We generally refer to this as “in flow”, a reference to Flow layout (though, these days, it can also refer to other layout modes like Flexbox).

What if we want to break the rules, though? What if we want to take an element out of this orderly flow, and stick it wherever we want?

In these cases, *absolute positioning* is our friend.

We generally use absolute positioning for things like:

- UI elements that need to float above the UI, like tooltips or dropdowns.
- Decorative elements that need to be stuck in certain positions (eg. abstract illustrations).
- Stacking multiple elements in the same place, like a deck of cards.

Let's start with an example:

```html
<style>
  .pink.box {
    position: absolute;
    top: 0px;
    right: 0px;
    width: 75px;
    height: 75px;
    background: deeppink;
  }
</style>

<div class="pink box"></div>
<p>Hello World</p>
```

In Flow layout, we would expect the pink box to sit on top of the paragraph, since that's their order in the DOM. Because our pink box uses absolute positioning, though, two things are different:

1. The pink box is nestled up in the top-right corner of the preview frame.
2. The "Hello world" paragraph has shifted up, to fill the space the pink box would normally fill.

Let's look at them in turn.

## Placement based on the frame

This is the main thing people think about when it comes to absolute positioning. We can stick something in the corner, or otherwise position something based on the box it's being constrained by, ignoring its "natural" position.

We can do this with 4 properties: `top`, `left`, `right`, and `bottom`. Above, we stuck our box in the top-right corner by specifying that it should be 0px from the top edge and 0px from the right edge.

It doesn't have to be stuck along an edge, either. Consider:

```html
<style>
  .pink.box {
    position: absolute;
    top: 20px;
    left: 25%;
    width: 75px;
    height: 75px;
    background: deeppink;
  }
</style>

<div class="pink box"></div>
```

We've instructed the box to sit 20px below the top edge of the frame, and 25% away from the left edge. The percentage is based on the total amount of space available.

![](../../images/03_rendering_logic_ii_02_01_width_percentage.png)

Notice how this is a totally different mechanism from relative positioning? Absolutely-positioned elements are adjusted based on their container, not based on their in-flow position.

To really drive the point home, try moving the pink box above the paragraphs in the HTML, so that it’s the first element after the `<style>` tag. Notice that it doesn't change anything in the rendered output!

```html
<style>
  .pink.box {
    position: absolute;
    top: 0px;
    right: 0px;
  }
</style>

<p>Paragraph One</p>
<p>Paragraph Two</p>
<p>Paragraph Three</p>
<!--
  cut-and-paste this box so
  that it sits above the
  paragraphs
-->
<div class="pink box"></div>
```

### Default placement

Here's a question: what happens if you set `position: absolute`, but *don't* give it an anchor by setting `top` / `left` / `right` / `bottom`?

Here's a playground. See if you can figure out what it's doing:

```html
<style>
  .box {
    background: slateblue;
  }
</style>

<p>
  Lorem Ipsum is simply dummy text of
  the printing and typesetting industry.
  <span class="box">Hello World</span>
  It has survived not only five centuries,
  but also the leap into electronic
  typesetting, remaining essentially
  unchanged.
</p>
```

Hint: try resizing the “Result” pane!

If we don't give our absolute element an anchor, **it sits in its default in-flow position**. I think of it as "inheriting" its default position from Flow layout.

See this for yourself by removing `position: absolute`. Notice that the element sits more-or-less in the same spot!*

It has one other effect, though. It causes the absolute element to stack on top of the surrounding text. Which takes us to the second aspect of absolute positioning…

## Effect on layout

This point is a bit less obvious, but maybe even more important. When we set something to be `position: absolute`, we **pull it out of flow.**

When the browser is laying out elements, it effectively pretends that absolutely-positioned elements don't exist. They're “incorporeal”: you can stick your hand right through them, like a hologram or a ghost.

To drive the point home, here are 3 paragraphs that have been set to be absolutely positioned:

```html
<style>
  p {
    position: absolute;
  }
</style>

<p>This is a paragraph.</p>
<p>Another paragraph, with different words.</p>
<p>Finally, to complete the set, a third.</p>
```

The browser starts by putting that first paragraph in its natural position, at the top of the document, but because it's absolute, it still considers that space empty.

Next, the second paragraph gets added in its natural position, which is also right at the top, since the container is effectively “empty”.

This process will continue for each provided `absolute` element.

Being able to take elements out-of-flow is super handy. Any time you want an element to be "floating above" the content, like a tooltip or a dropdown or a modal, absolute positioning is your friend.

### Collapsing parents

While often the ability to take an element out-of-flow is useful, there are times when it can be annoying. Consider this example:

```html
<style>
  .child {
    /* Toggle this property: */
    /* position: absolute; */

    width: 200px;
    height: 200px;
    background: hotpink;
    opacity: 0.5;
  }

  .parent {
    border: 4px solid;
  }</style>

<div class="parent">
  <div class="child"></div>
</div>
```

In this example, we have a pink box sitting within a black-border parent. When we toggle on that `position: absolute`, you'll notice that the parent "collapses" down, so that it's 8px tall (4px top border, 4px bottom).

Why does this happen? Well, in terms of flow layout, the parent is empty! Remember, absolute elements are like holograms, they don't *really* exist. And since this parent element has no other children, it's as if it was an empty div.

> The right tool for the job
>
> You might be wondering: *how do we fix this?* Is there a way to stop the parent from collapsing, while still using absolute positioning on the child?
>
> Unfortunately, I'm not aware of any way to do this (at least, not without resorting to a bunch of hacky JS), but I sorta think it's the wrong question.
>
> *In general,* absolute positioning is intended to be used in situations where we *don't* want it to affect its surrounding layout.
>
> If you find yourself running into this problem over and over, it's likely that you're reaching for absolute positioning in situations where another layout mode (eg. Flexbox, Grid) would be more appropriate.

## Absolute sizes

> Video skipped.

Here's the playground from the video:

```html
<style>
  .abs {
    position: absolute;
    top: 32px;
    left: 32px;
    border: 2px solid slateblue;
  }
</style>

<div class="abs">
  Look at me! I am a very long sentence with far too many words and letters to fit on a single line in the available space.
</div>
```
