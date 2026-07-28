# Fill Modes

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/04-fill-modes

Probably the most confusing aspect of keyframe animations is *fill modes*. They're the biggest obstacle on our path towards confidence.

First, let's start with a problem.

We want our element to fade out. The animation itself works fine, but when it's over, the element pops back into existence:

If we were to graph the element's opacity over time, it would look something like this:

![graph showing how the opacity goes from 1 to 0 over the first second, and then jumps to 1, its default value, forever](../../images/09_animations_05_01_graph_showing_how_the_opacity_goes_from_1_to_0_over_the_first_second_and_then_jumps_to_1_its_default_value_forever.svg)

Why does the element jump back to full visibility? Well, the declarations in the `from` and `to` blocks only apply *while the animation is running*.

After that first 1000ms, the animation packs itself up and hits the road. The declarations in the `to` block dissipate, leaving our element with whatever CSS declarations have been defined elsewhere. Since we haven't set `opacity` for this element anywhere else, it snaps back to its default value (`1`).

One way to solve this is to add an `opacity` declaration to the `.box` selector directly:

While the animation is running, the declarations in the `@keyframes` statement overrule the opacity declaration in the `.box` selector. Once the animation wraps up, though, that declaration kicks in and keeps the box hidden.

> Specificity?
>
> You might be wondering: how "specific" are the declarations in a `@keyframes` statement? Will they *always* overrule other selectors while the animation is running?
>
> But what about keyframe animations? What is their specificity?
>
> It turns out that specificity isn't really the right way to think about this; instead, we need to think about **cascade origins.**
>

>
> A “cascade origin” is a source of selectors. For example, browsers come with a bunch of built-in styles—that's why anchor tags are blue and underlined by default. These styles are part of the *User-Agent Origin*.
>
> **The specificity rules only apply when comparing selectors in the same origin.** The styles we write normally are part of the “Author Origin”, and Author Origin styles win out over ones written in the User-Agent Origin.
>
> Here's why this is relevant: keyframe animations are their own special origin, and its styles are applied later.
>
> Think of it in terms of a fighting video game. In Round One, all of the default browser styles are applied, following standard specificity rules. In Round Two, the selectors we've provided battle it out. In Round Three, `@keyframes` declarations are applied. It doesn't matter how specific a selector is if it's applied in Round Two; our `@keyframes` declaration will overwrite it.
>
> [According to the specification](https://www.w3.org/TR/css-cascade-3/#cascade-sort), there are actually 8 rounds, not 3. Interestingly, declarations with `!important` are considered part of a different origin! At least, in theory.*
>
> This is why our keyframe animations will apply, regardless of specificity.

So, we can update our CSS so that the element's properties match the `to` block, but is that really the best way?

## Filling forwards

Instead of relying on default declarations, let's consider another approach, using `animation-fill-mode`:

`animation-fill-mode` lets us persist the final value from the animation, *forwards in time*.

![graph showing how the opacity goes from 1 to 0 over the first second, and then stays at 0, forward in time](../../images/09_animations_05_02_graph_showing_how_the_opacity_goes_from_1_to_0_over_the_first_second_and_then_stays_at_0_forward_in_time.svg)

"forwards" is a very confusing name, but hopefully seeing it on the graph makes it a bit clearer.

Imagine if we recorded the first 10 seconds the user spent on our page. We can now scrub forwards and backwards in time through this recording.

As we scrub through the first second, the box slowly disappears. For the next 9 seconds, the box remains invisible, because `animation-fill-mode: forwards` effectively copying the declarations from the `to` block, and persisting them as we scrub forwards in time.

## Filling backwards

By default, animations will run immediately, as soon as the `animation` property is set.

Like with `transition`, though, we can specify a delay if we'd like the animation to start a bit later.

Unfortunately, we run into a similar issue:

```html
<style>
  @keyframes slide-in {
    from {
      transform: translateX(-100%);
      opacity: 0.25;
    }
    to {
      transform: translateX(0%);
      opacity: 1;
    }
  }

  .box {
    animation: slide-in 1000ms;
    animation-delay: 500ms;
  }
</style>

<div class="box">Hello World</div>
```

For that first half-second, the element is fully visible:

![graph showing how the opacity starts at 1, before jumping down to 0 when the animation starts](../../images/09_animations_05_03_graph_showing_how_the_opacity_starts_at_1_before_jumping_down_to_0_when_the_animation_starts.svg)

This issue is caused by the same culprit. For that first 500ms, no CSS from the animation is applied.

`animation-fill-mode` has another value, `backwards`, which allows us to apply the animation's initial state **backwards in time.**

![The same graph as above, but fixed so that opacity is 0 until the animation starts](../../images/09_animations_05_04_the_same_graph_as_above_but_fixed_so_that_opacity_is_0_until_the_animation_starts.svg)

Essentially what we've said here is to copy all of the declarations in the `from` block and apply them to the element ASAP, before the animation has started.

```html
<style>
  @keyframes slide-in {
    from {
      transform: translateX(-100%);
      opacity: 0.25;
    }
    to {
      transform: translateX(0%);
      opacity: 1;
    }
  }

  .box {
    animation: slide-in 1000ms;
    animation-delay: 500ms;
  }
</style>

<div class="box">Hello World</div>
```

What if we want to persist the animation forwards *and* backwards? We can use a third value, `both`, which persists in both directions:

![The same graph as above, but fixed so that opacity is 0 until the animation starts](../../images/09_animations_05_05_the_same_graph_as_above_but_fixed_so_that_opacity_is_0_until_the_animation_starts.svg)

In general, I want the initial value in my keyframe to be applied during the delay. And I want the final value to keep applying after the animation has ended. I apply `animation-fill-mode: both` as a matter of habit to my keyframe animations. I wish it was the default value.

Like all of the animation properties we're discussing, it can be tossed into the `animation` shorthand:

```css
.box {
  animation: slide-in 1000ms ease-out both;
  animation-delay: 500ms;
}
```
