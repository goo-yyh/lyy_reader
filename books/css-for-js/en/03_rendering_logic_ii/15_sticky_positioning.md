# Sticky Positioning

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/15-sticky

`position: sticky` is the newest addition to the crew. The idea is that as you scroll, an element can "stick" to the edge. At that moment, it transitions from being relatively-positioned to being fixed-positioned.

In addition to setting `position: sticky`, you also need to pick at least one edge to stick to (top, left, right, bottom). Most commonly, this is done with `top: 0px` (or `top: 0`; the unit is optional when it's zero).

```html
<style>
  .sticky-ball {
    position: sticky;
    top: 0;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: deeppink;
  }
  /*
    Artificially boost the size of the
    "body", so that the frame can be
    scrolled.
  */
  html, body {
    height: 150%;
    padding: 48px;
  }
</style>

<div class="sticky-ball"></div>
<p>Scroll within this white box!</p>
```

There's a lot of subtlety with `position: sticky`. Let's go through some of the details.

## Stays in their box

An often-overlooked aspect of `position: sticky` is that the element will never follow the scroll outside of its parent container. Sticky elements only stick while their container is in view.

In the following example, scroll all the way to the bottom, and note that the pink circle never leaves the black rectangle:

```html
<style>
  .sticky-ball {
    position: sticky;
    top: 0;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: deeppink;
  }

  .wrapper {
    height: 50%;
    margin-top: 25%;
    margin-bottom: 100%;
    border: 4px solid;
  }
  html, body {
    height: 165%;
  }
</style>

<div class="wrapper">
  <div class="sticky-ball"></div>
</div>
```

I used this effect years ago in a portfolio I created for myself. Notice how each section's header stays adjacent to its content:

Here's an example of how this effect could be built. Note that it uses a bit of Flexbox to structure the layout. We'll cover Flexbox in depth in Module 4.

```html
<style>
  section h2 {
    position: sticky;
    top: 0;
  }
</style>

<section>
  <h2>Section 1</h2>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque elementum scelerisque elit in convallis. In ut urna in libero venenatis facilisis ut sit amet velit. Nunc tempor arcu id orci mollis, eget ornare nisl pellentesque.</p>
</section>
<section>
  <h2>Section 2</h2>
  <p>Ut mattis nunc id sem fermentum tincidunt. Nam consequat augue justo. Mauris ut magna mattis, ullamcorper massa vitae, lacinia nisl. Donec pretium non massa et tincidunt. Donec sed laoreet metus. Aliquam tincidunt ultrices libero pretium dictum. Praesent nec consequat turpis. Praesent placerat nec justo at eleifend.</p>
</section>
<section>
  <h2>Section 3</h2>
  <p>Vestibulum ut pellentesque dolor. In volutpat ultrices magna a lacinia. Nunc at leo eros. Pellentesque imperdiet, lectus vitae commodo feugiat, neque nibh iaculis risus, a eleifend neque dolor a mauris.</p>
</section>
```

This effect is so cool because it convinces the eye that each heading "knows" to stop before the next one. In reality, each heading is inside a box, and can't leave that box.

Add a border to each `section` to reveal the truth.

## Offset

As we've seen, every `position` value changes the way `top`/`left`/`right`/`bottom` work:

- With relative positioning, the element is shifted from its natural, in-flow position
- With absolute positioning, the element is distanced from its containing block's edge
- With fixed positioning, the element is adjusted based on the viewport

With sticky positioning, these values control the “stick point”, the minimum gap.

We can set it to `0px` if we want it to stick right against the edge, or we can pick a bigger number to give it a bit of breathing room. We can even use negative numbers if we want!

```html
<style>
  .sticky-ball {
    position: sticky;
  }
  .sticky-ball.one {
    top: 25px;
  }
  .sticky-ball.two {
    top: 0px;
  }
  .sticky-ball.three {
    top: -25px;
  }
</style>

<div class="wrapper">
  <div class="sticky-ball one"></div>
  <div class="sticky-ball two"></div>
  <div class="sticky-ball three"></div>
</div>
```

This does feel sorta weird to me. Typically, we imagine directions like `top` pushing an element around, affecting its position on the page. With sticky positioning, however, it's all about the “stick point”. `top` sets the minimum distance that the element will sit from the top of the viewport.

In many cases, we'll want to use `top: 0px` so that the element sticks right at the top of the viewport, but we can choose different values depending on the effect we're going for.

## Not incorporeal

Earlier, we saw how absolute and fixed elements are “incorporeal”—they don't block out any space, like holograms. If they have any static or relative siblings, those siblings will be positioned as if the absolute/fixed elements don't exist.

Sticky elements are like relative or static elements in this regard; they're laid out in-flow. They take up real space, and that space remains taken even when the element is stuck to an edge during scrolling.

Toggle the `.main.box` element below between fixed and sticky, and **notice how its siblings and parent container change:**

```html
<style>
  .main.box {
    /* Change me to “fixed”! */
    position: fixed;
    top: 0;
  }
</style>

<div class="wrapper">
  <div class="main box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

When we change our pink box to be `position: fixed`, the other boxes move up to fill the space, and the parent shrinks to half of its original height.

Sticky elements are considered "in-flow", while fixed elements aren’t.

## Horizontal stickiness

Sticky positioning is almost always used with vertical scrolling, but it doesn't have to be! Here's an example with both vertical and horizontal stickiness:

```html
<style>
  .main.box {
    /* Change me to “fixed”! */
    position: fixed;
    top: 0;
  }
</style>

<div class="wrapper">
  <div class="main box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

## Sticky positioning and browser support

Happily, `position: sticky` is [supported across all major browsers](https://caniuse.com/css-sticky).

You may have heard that sticky (or even fixed!) positioning is buggy on mobile. It is true that for a while, iOS Safari in particular had trouble with it… but those days are long over. **You can safely use sticky positioning on iOS and Android.**

For a very long time, `position: sticky` didn't play nicely with HTML tables in Chrome: specifically, you couldn't set a `<thead>` or `<tbody>` to be sticky, you had to set individual cells (and it was kinda wonky). Fortunately, this has been addressed in Chrome 91; [sticky tables work across all major browsers now!](https://twitter.com/chriscoyier/status/1400897989842030593)
