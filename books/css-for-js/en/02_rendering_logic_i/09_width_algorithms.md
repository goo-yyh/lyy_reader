# Width Algorithms

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/10-widths

In the previous lesson, we learned how block-level elements like `h1` and `p` will expand to fill the available space.

It's easy to assume that this means that they have a default `width` of `100%`, but that wouldn't quite be right.

In the following playground, **try toggling the `width: 100%` declaration in the devtools**, to see how it affects the size of the heading:

```html
<style>
  h1 {
    width: 100%;
    margin: 0 16px;
    background-color: chartreuse;
  }
</style>

<h1>
  Hello World
</h1>
```

When we enable `width: 100%`, we cause the heading to pop outside of our frame. This happens because of the left margin.

When we use percentage-based widths, those percentages are **based on the parent element's content space**. If the `body` tag makes 400px of space available, any child with 100% width will become 400px wide, regardless of any other circumstances. This calculation happens *first*, before the margin is applied.

Block elements have a default `width` value of `auto`, not `100%`. `width: auto` works very similar to `margin: auto`; it's a hungry value that will grow as much as it's able to, but no more. In the case above, our `h1` will grow to fill the container *minus* the 16px of left margin.

It's a subtle but important distinction: by default, block elements have *dynamic sizing*. They're context-aware.

## Keyword values

Broadly speaking, there are two kinds of values we can specify for `width`:

1. Measurements (100%, 200px, 5rem)
2. Keywords (auto, fit-content)

Measurement-based values are either completely explicit (eg. 200px), or relative to the parent's available space (eg. 50%). Keywords, on the other hand, let us specify different sorts of behaviours depending on the context.

We've already seen how `auto` will let our element greedily consume the available space while respecting any constraints. Let's look at some of our other options!

### min-content

When we set `width: min-content`, we're specifying that we want our element to become as narrow as it can, *based on the child contents*. This is a totally different perspective: we aren't sizing based on the space made available by the parent, we're sizing based on the element's children!

This value is known as an *intrinsic value*, while measurements and the `auto` keyword are *extrinsic*. The distinction is based on whether we're focusing on the element itself, or the space made available by the element's parent.

Here's an example:

```html
<style>
  h1 {
    background-color: fuchsia;
  }
</style>

<h1>
  This heading is shrunk down.
</h1>
```

In this case, we wind up with a *very* narrow heading, because it chooses the smallest possible value for `width` that still contains each word. Whenever it encounters whitespace or a hyphenated word, it'll break it onto a new line.

This value can be useful for certain kinds of effects.

### max-content

This value is similar in principle, but it takes an opposite strategy: it *never* adds any line-breaks. The element's width will be the smallest value that contains the content, without breaking it up:

```html
<style>
  h1 {
    width: max-content;
    background-color: mediumspringgreen;
  }
</style>

<h1>
  This heading is constrained using max-content, which causes the line to extend far longer than it otherwise would!
</h1>
```

As you can see, an element with `width: max-content` pays no attention to the constraints set by the parent. It will size the element based purely on the length of its unbroken children.

Why would this be useful? Well, it produces a nice effect when the content is short enough to fit within the parent:

```html
<style>
  h1 {
    width: max-content;
    background-color: mediumspringgreen;
  }
</style>

<h1>A short heading</h1>
```

Unlike with `auto`, `max-content` doesn't fill the available space. If we want to add a background color *only* around the letters, this would be a neat way to do it!

Of course, our work needs to render correctly across screens of all sizes. We can't assume that the container will always be big enough to contain the heading! Thankfully, one more value is provided by the browser…

### fit-content

If these keywords were bowls of porridge, `fit-content` would be the one that Goldilocks declares "just right".

Here's how it works: like `min-content` and `max-content`, the width is based on the size of the children. If that width can fit within the parent container, it behaves just like `max-content`, not adding any line-breaks.

If the content is too wide to fit in the parent, however, it adds line-breaks as-needed to ensure it never exceeds the available space. It behaves just like `width: auto`.

```html
<style>
  h2 {
    width: fit-content;
    background-color: peachpuff;
    margin-bottom: 16px;
    padding: 8px;
  }
</style>

<h2>Short</h2>
<h2>A mid-length heading</h2>
<h2>The longest heading you've ever seen in your life, will it ever end, ahhhhh ohmigod 😬😬😬😬😬😬😬</h2>
```

## Min and max widths

We can add constraints to an element's size using `min-width` and `max-width`.

```html
<style>
  .box {
    width: 50%;
    min-width: 170px;
    max-width: 300px;
    margin: 0 auto;
    border: solid hotpink;
  }
</style>

<div class="box">
  Hello World
</div>
```

Try resizing this result to see how the box changes size!

The particularly exciting thing about `min-width` and `max-width` is that they let us *mix units*. We can specify constraints in pixels, but set a percentage `width`.

We'll explore these ideas much more in Module 5.
