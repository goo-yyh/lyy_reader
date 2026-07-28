# Stacking Contexts

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/07-stacking-contexts

Here's a question with a surprisingly-complex answer: how does the browser decide which element to render "on top" when elements overlap?

It depends on the layout mode!

In Flow layout, elements don't overlap much, but we can force it with negative margin:

```html
<style>
  .box {
    width: 50px;
    height: 50px;
    border: 3px solid;
    background: silver;
    font-size: 2rem;
    text-align: center;
  }
  
  .second.box {
    margin-top: -30px;
    margin-left: 20px;
    background: hotpink;
  }
</style>

<div class="first box">
  Aa
</div>
<div class="second box">
  B
</div>
```

In this case, the DOM order matters. The pink box comes after the silver box in the DOM, and so it's painted on top.

There is one catch, though: in Flow layout, content is painted separately from the background.

Check out what happens if we add some text to these boxes:

```html
<style>
  .box {
    width: 50px;
    height: 50px;
    border: 3px solid;
    background: silver;
    font-size: 2rem;
    text-align: center;
  }
  
  .second.box {
    margin-top: -30px;
    margin-left: 20px;
    background: hotpink;
  }
</style>

<div class="first box">
  Aa
</div>
<div class="second box">
  B
</div>
```

In Flow layout, background colors and borders are truly meant to be *in the background*. The content will float on top. That's why the letter `A` shows up on top of the pink box.

The truth is that Flow layout isn't really built with layering in mind. Most of the time, when we want to layer elements, we'll want to use positioned layout.

Check out what happens if we add relative positioning to the silver box:

```html
<style>
  .first.box {
    position: relative;
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

As a general rule, **positioned elements will always render on top of non-positioned ones**. We can think of it as a two-stage process: first, all of the non-positioned elements are rendered (everything using Flow, Flexbox, Grid…). Next, all of the positioned elements are rendered on top (relative, absolute, fixed, sticky).

What if we set *both* elements to use relative positioning? In that case, the DOM order wins:

```html
<style>
  .box {
    position: relative;
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

To summarize:

- When all siblings are rendered in Flow layout, the DOM order controls how the background elements overlap, but the content will always float to the front.
- If one sibling uses positioned layout, it will appear above its non-positioned sibling, no matter what the DOM order is.
- If both siblings use positioned layout, the DOM order controls which element will be on top. Unlike in Flow layout, the content does not float to the front.

That's how the stacking order is calculated by default, but CSS gives us a tool to override this default behaviour. Let's talk about the `z-index` property.

## z-index

If we want the layered order to be different from the DOM order, we can use the `z-index` property to manually reorder them:

```html
<style>
  .box {
    position: relative;
  }
  
  .first.box {
    z-index: 2;
  }
  
  .second.box {
    z-index: 1;
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

`z-index` only works with positioned elements*. It will have no effect on an element being rendered in Flow layout.

The `z` in `z-index` refers to the `z` axis:

- x
  
  is left/right
- y
  
  is up/down
- z
  
  is forward/backward

A good way to think about this is that elements with a higher z-index are placed *closer* to the viewer in 3D space, coming out of the screen:

312

(Hover over the iMac to view the visualization!)

The default value of the `z-index` property is `auto`, which is equivalent to the number `0`. Therefore, any value greater than 0 can be used to "promote" an element to sit in front of its siblings:

```html
<style>
  .box {
    position: relative;
  }
  
  .first.box {
    z-index: 1;
  }
  
  .second.box {
    /* Not setting a z-index value */
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

### Negative z-indexes

z-index values must be integers, and they're allowed to be negative. `z-index: -1` is a valid declaration.

In my experience, though, negative z-indexes introduce additional complexity without offering much benefit. Every time I've tried to use negative z-index values, I've wound up regretting it.

As such, we won't cover them in this course.

## Introducing stacking contexts

> Video skipped.

The playground shown in this video can be played with here:

```html
<style>
  header {
    position: relative;
    z-index: 2;
  }

  main {
    position: relative;
    /*
      Toggle this property to
      create/destroy the stacking
      context
    */
    z-index: 1;
  }

  .tooltip {
    position: absolute;
    z-index: 999999;
    top: -12px;
  }

  /* Additional styles: */
  body {
    background: #eee;
  }

  header {
    height: 60px;
    line-height: 60px;
    background: pink;
    text-align: center;
  }

  main {
    padding: 32px;
  }

  .tooltip {
    left: 0px;
    right: 0px;
    margin: 0 auto;
    width: 90px;
    text-align: center;
    padding: 8px;
    background: white;
    box-shadow: 1px 2px 8px hsl(0deg 0% 0% / 0.25);
    border-radius: 6px;
  }
</style>

<header>
  My Cool Site
</header>

<main>
  <div class="tooltip">
    A tooltip
  </div>
  <p>Some main content</p>
</main>
```

### Creating new contexts

In the video above, we saw how we can create a stacking context by combining a non-static position with a `z-index`. This isn't the only way, however!

Here are some other declarations that create a new stacking context:

- Setting
  
  opacity
  
  to a value less than
  
  1
- Setting
  
  position
  
  to
  
  fixed
  
  or
  
  sticky
  
  (No z-index needed for these values!)
- Applying a
  
  mix-blend-mode
  
  other than
  
  normal
- Adding a
  
  z-index
  
  to a child inside a
  
  display: flex
  
  or
  
  display: grid
  
  container
- Using
  
  transform
  
  ,
  
  filter
  
  ,
  
  clip-path
  
  , or
  
  perspective
- Explicitly creating a context with
  
  isolation: isolate
  
  (More on this soon!)

If you're curious, you can see the [full list of how stacking contexts are created](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Positioning/Understanding_z_index/The_stacking_context) on MDN.

## Debugging stacking contexts

Stacking contexts are the source of a lot of trouble.

When I worked at Khan Academy, we kept having regressions around our modal and our site header; no matter how aggressively-high we set the modal's `z-index`, the blasted header kept poking out on top.

On this very course platform, early beta users spotted a similar problem:

No matter how much experience you have, you'll occasionally run into these issues. The good news is that with the right combination of knowledge, experience, and tooling, we can solve these issues without breaking a sweat.

We're going to learn more about stacking contexts in the lessons ahead, but I want to introduce a *super* nifty tool first: [**CSS Stacking Context Inspector**](https://github.com/andreadev-it/stacking-contexts-inspector).

This is a free Chrome/Firefox extension which answers a few critical questions about any individual element:

- Which stacking context does this element belong to?
- Does it create a stacking context of its own?
- If it uses the
  
  z-index
  
  property, is it having any effect? If not, why not?
- Where does it sit relative to other elements in the same stacking context?

Install CSS Stacking Context Inspector:

- For Chrome
- For Firefox
