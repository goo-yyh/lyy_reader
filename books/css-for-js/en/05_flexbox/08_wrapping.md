# Wrapping

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/08-wrapping

In Module 1, we saw how `inline` elements in Flow layout have a super-power: [they can line-wrap](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout#inline-elements-can-line-wrap). Like a sushi roll getting chopped into pieces, inline elements can be broken up to spread over multiple lines.

In Flexbox, a similar concept exists, via the `flex-wrap` property.

Let's learn more about how it works:

> Video skipped.

Here's the final result from the video:

## Content vs. items

> Video skipped.

Here's the demo unit from this video:

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row

justify-content: flex-start

justify-content: flex-end

justify-content: center

justify-content: space-between

justify-content: space-around

justify-content: space-evenly

justify-content: flex-start

align-items: stretch

align-items: flex-start

align-items: flex-end

align-items: center

align-items: baseline

align-items: flex-start

align-content: stretch

align-content: flex-start

align-content: flex-end

align-content: center

align-content: baseline

align-content: flex-start

> Two dimensions
>
> Before this lesson, all of the examples we've seen have existed in a single dimension. `flex-wrap` allows us to dip our toes into two-dimensional layouts.
>
> Ultimately, however, we aren't going to go *too* deep into this. The reason is that CSS Grid offers a more compelling story for two-dimensional layouts.
>
> CSS Grid is well-supported in all major browsers, but not in Internet Explorer. If you still need to support IE, I'd suggest having a reasonable fallback for that browser (eg. instead of placing things in a grid, stack elements in a large column). Supporting a browser does *not* mean that the experience has to be 100% identical.

## Exercise

### Deconstructed Pancake

Here's a layout I bet you've seen on marketing pages before:

Now we could solve this with media queries, but I'd rather solve it using Flexbox. We should be able to use flex-wrap to reconstruct this effect!

Give it a shot:

```html
<style>
  main {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
  article {
    flex: 0 1 150px;
  }
</style>

<main>
  <article></article>
  <article></article>
  <article></article>
</main>
```

**Solution:**

> Video skipped.

This layout is known as the [“Deconstructed pancake”](https://web.dev/articles/one-line-layouts#02_the_deconstructed_pancake_flex_grow_shrink_basewidth).
