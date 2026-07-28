# Relative Positioning

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/01-positioning

![Rendering Logic II cover](../../images/03_rendering_logic_ii_01_cover.png)

In the last module, we learned about Flow layout. It's the “OG”? layout algorithm of the web. But it's not alone.

In this section, we're going to look at another layout mode: *Positioned layout*.

The defining feature of positioned layout is that items can overlap. The Flow Layout algorithm tries very hard to make sure that multiple elements never occupy the same pixels. With positioned layout, however, we can break out of the box.

We can opt into Positioned layout using the `position` property. It can be set to `relative`, `absolute`, `fixed`, or `sticky`. Each one works in a unique way, like a mini-layout-algorithm within the layout algorithm.

In the lessons ahead, we'll explore all of these different variants to Positioned layout.

> Static positioning
>
> The default value of the `position` property is `static`.
>
> Occasionally, you'll see tutorials refer to "statically-positioned" elements. All this really means is that the elements are *not* using Positioned layout; they're using some other layout mode, like Flow or Flexbox or Grid.
>
> If an element is currently using Positioned layout and you want to opt out, you can set `position` to either `static` or `initial`:
>
> ```css
> .box {
>   /* Revert to its default value, which is ‘static’ */
>   position: initial;
> }
> ```

## Relative positioning

Of all the Positioned layout sub-genres, `relative` is the most subtle.

```css
.some-box {
  position: relative;
}
```

You can often slap `position: relative` on an element, and observe zero difference. It appears to have no effect!

In fact, it does two things:

1. Constrains certain children (we'll get to this shortly!)
2. Enables additional CSS properties to be used.

When we opt into Positioned layout, we enable a handful of new CSS properties, including:

- top
- left
- right
- bottom

We can use those directional values to shift the element around. With relative positioning, those values are *relative to its natural position.*

It's common to use `top` and `left` to push things along the vertical and horizontal axes respectively. Give it a shot here, to see how the element reacts:

```html
<style>
  .box {
    position: relative;
    /* 👇 Change me! */
    top: 0px;
    left: 0px;
  }
</style>

<div class="wrapper">
  <div class="box"></div>
</div>
```

You can also use negative numbers to push the element in the opposite direction; for relatively-positioned nodes, `left: -10px` has the same effect as `right: 10px`.

You might be thinking: “that's cool and all, but I can already push an element around with margin! What's the difference?”

**The big difference is that `position` doesn't impact layout.** When we apply margin to an element, it can affect many other elements, potentially causing them to shift around. But when we push a relatively-positioned element around with top/left/right/bottom, that displacement occurs *after* all of the layout calculations. So, nothing else will move.

Compare them in this playground:

```html
<style>
  .with-margin {
    margin-top: 20px;
  }
  .with-position {
    position: relative;
    top: 20px;
  }
</style>

<section>
  Natural
  <div class="pink box"></div>
  <div class="box"></div>
  <div class="box"></div>
</section>
<section>
  “margin-top”
  <div class="pink box with-margin"></div>
  <div class="box"></div>
  <div class="box"></div>
</section>
<section>
  “top”
  <div class="pink box with-position"></div>
  <div class="box"></div>
  <div class="box"></div>
</section>
```

Whether we use relative-positioning and `top` or `margin-top`, the pink box winds up in the same spot (20px lower than its natural position). With `margin-top`, though, the black boxes below the pink ones get shuffled along too, like a row of cars forced to back up to let a truck turn.

Similarly, when block items don't have a specified width, they can dynamically resize when, say, `margin-left` is increased. `left`, on the other hand, pushes an item around without ever changing its dimensions.

```html
<style>
  .with-margin {
    margin-left: 40px;
  }
  .with-position {
    position: relative;
    left: 40px;
  }
</style>

<section>
  “margin-left”
  <div class="pink box with-margin"></div>
</section>
<section>
  “left”
  <div class="pink box with-position"></div>
</section>
```

Notice how the right-hand column's box "seeps out" of the container, whilst the left-hand column's box gets narrower.

Which of these is better? Well, it depends on the situation! Sometimes you want to shift an item around independently, and sometimes you'll want it to remain "context-aware". There's also a third option, using transforms, which we'll learn about [later on in the course](https://courses.joshwcomeau.com/css-for-js/08-animations/01-transforms).

Finally, it's important to note that relative positioning can be applied to *both block and inline elements*. This allows us to nudge inline elements in a way that isn't really possible otherwise.

```html
<style>
  strong {
    position: relative;
    top: -4px;
  }
</style>

<p>
  This paragraph has some bolded text, and it <strong>appears to float</strong> a bit!
</p>
```

Relative positioning opens some interesting doors, but we're just getting started with this layout mode. Let's look at another variant.
