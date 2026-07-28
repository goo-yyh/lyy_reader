# Rendering Contexts

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/14-3d-rendering-contexts

So far, we've seen how to make something *appear* 3D, with the `perspective` property.

Here's an example of how this property can be used, alongside 3D transforms, to build “tilting” cards. **Hover/focus the cards** to see them tilt:

This demo combines a bunch of stuff we've been learning through this module:

- On hover/focus, each card is rotating by -35 degrees along the X axis. We're animating the effect using
  
  the “transition” property
  
  .
- We want the cards to pivot along their top edge, and so we've set the
  
  “transform-origin”
  
  to change the element's origin.
- We want all cards to share the same
  
  perspective projection
  
  , and so we set
  
  perspective: 500px
  
  on the shared
  
  .wrapper
  
  parent. Cards on the left and right sides will tilt towards the center.

**There are a number of problems with this demo, however.**

You might've noticed the biggest issue: cards on the right tilt *in front* of their siblings:

**Why does this happen?** Well, we're rotating the cards in 3D space, but they're still being stacked according to the [stacking context stuff](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/07-stacking-contexts) we learned in Module 2. Specifically, because we haven't used `z-index`, the stacking order is determined by DOM order; the 5th card sits in front of the 4th, the 4th in front of the 3rd, etc.

So, hm. We *could* solve this by manually tweaking the `z-index` on each card, so that the middle card is in front… Maybe something like this?

![Screenshot of the above UI, showing the middle card with z-index 3, the cards on either side with z-index 2, and the cards at each end with z-index 1](../../images/09_animations_15_01_screenshot_of_the_above_ui_showing_the_middle_card_with_z_index_3_the_cards_on_either_side_with_z_index_2_and_the_cards_at_each_end_with_z_index_1.png)

This could work, **but there's a better option.**

Introducing the `transform-style` property:

```html
<style>
  .wrapper {
    transform-style: preserve-3d;
    perspective: 500px;
  }
</style>

<div class="wrapper">
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/safari.png"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/edge.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/opera.svg"
      />
    </article>
  </a>
</div>
```

> Glitchy on Firefox
>
> If you're using Firefox, you might notice that the hover event triggers inconsistently. It's not very pleasant!
>
> We'll address this issue in the next lesson, [Gotchas](https://courses.joshwcomeau.com/css-for-js/08-animations/15-gotchas)

Much better!

When we set `transform-style: preserve-3d`, we opt into a different stacking algorithm. Instead of being based purely on stacking contexts and `z-index` layers, we *position the elements in 3D space!*

With `transform-style: preserve-3d`, the `z-index` property can still be used to set the default position, but the moment we start tilting or moving an item in 3D space, that takes precedence.

**This is a big deal.** It essentially gives us a legit 3D engine to work with in CSS! We can do things that aren't otherwise possible with `z-index`:

```html
<style>
  @keyframes move-around {
    from {
      transform: translateZ(50px);
    }
    to {
      transform: translateZ(-50px);
    }
  }
  
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
  }
  .red-box {
    transform: rotateX(45deg);
  }
  .yellow-circle {
    animation:
      move-around 2000ms ease-in-out
      infinite alternate;
  }
</style>

<div class="wrapper">
  <div class="red-box"></div>
  <div class="yellow-circle"></div>
</div>
```

In this example, a yellow circle is moving forwards and backwards in 3D space. A red rectangle has been tilted backwards, so that the circle will intersect it at an angle.

Here's the same animation, but rotated so that we can see what's going on more clearly:

Pretty cool, right?

## 3D rendering contexts

When we apply `transform-style: preserve-3d`, we create a **3D rendering context**.

It's a bit like how certain CSS properties like `position: fixed` create a *stacking* context. With `transform-style: preserve-3d`, we allow the element's children to be repositioned in 3D space. When one element moves closer, it'll be painted above its siblings in the 3D rendering context.

I feel like it's really easy to get `perspective` and `transform-style` mixed up, but they accomplish different goals:

- perspective
  
  is all about the visuals of how items are presented. By default, CSS uses
  
  orthographic projection
  
  , like that “Where's Waldo?” drawing, but we can flip to
  
  perspective projection
  
  with the
  
  perspective
  
  attribute.
- transform-style
  
  creates a 3D rendering context, which allows items to be moved around in 3D space, changing which elements show up “in front”, and allowing elements to intersect.

We've already seen what happens when we set `perspective` without setting `transform-style`: elements will appear to rotate and move in 3D space, but it's a purely visual effect. The layering / paint order is still determined by things like `z-index` and DOM order.

And if we set `transform-style` without setting `perspective`, elements can move in 3D space, but they still appear flat:

```html
<style>
  .wrapper {
    /* perspective: 500px; */
    transform-style: preserve-3d;
  }
</style>

<div class="wrapper">
  <div class="red-box"></div>
  <div class="yellow-circle"></div>
</div>
```

Unfortunately, there are quite a few gotchas with 3D rendering contexts, and 3D transforms in general. We'll discuss them in the next lesson.
