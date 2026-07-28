# Padding

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/05-padding

A helpful way to think about padding is that it's "inner space".

Imagine that you add a background color to an element with some padding:

```css
.some-fella {
  padding: 48px;
  background-color: tomato;
}
```

Because padding is on the inside, the padded area also receives the background color:

48px

48px

48px

48px

Padding can be set for all directions at once, or it can be specified for individual directions:

```css
.even-padding {
  padding: 20px;
}

.asymmetric-padding {
  padding-top: 20px;
  padding-bottom: 40px;
  padding-left: 60px;
  padding-right: 80px;
}

/* The same thing, but using ✨ logical properties ✨ */
.asymmetric-logical-padding {
  padding-block-start: 20px;
  padding-block-end: 40px;
  padding-inline-start: 60px;
  padding-inline-end: 80px;
}
```

## Units

When applying padding, we can pick from a pretty wide range of units. The most common ones are:

- px
- em
- rem

Many developers believe that pixels are bad for accessibility. This is true when it comes to *font size*, but I actually think pixels are the best unit to use for padding.

> Video skipped.

Here's the snippet from the video:

```html
<style>
  header {
    font-size: 2rem;
    padding: 32px;
    background-color: peachpuff;
  }
  main {
    background: silver;
    padding: 32px;
  }
</style>

<header>
  My App
</header>
<main>
  <p>
    These are some words you might find on a web application.
    They are indeed words, and nobody can refute that.
  </p>
</main>
```

> Padding percentages
>
> Can we use percentages for padding, like this?
>
> ```css
> .box {
>   padding-top: 25%;
> }
> ```
>
> We *can*, but the result is surprising and counter-intuitive; **percentages are always calculated based on the element's available width.** This is true for left/right padding, and even for top/bottom padding!
>
> ```html
> <style>
>   .box {
>     border: 2px solid;
>     padding-top: 25%;
>   }
> </style>
>
> <div class="box"></div>
> ```
>
> Try resizing the “Result” tab, and notice how the box grows and shrinks. This is because the top padding is equal to 25% of the available horizontal space, based on how wide the parent element is.
>
> For a while, this quirky behavior was actually useful in certain situations, when we wanted to preserve a specific aspect ratio. We'll learn more about this [in Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-aspect-ratio).

## Shorthand properties

The `padding` property has a couple tricks up its sleeve. It can be used to set asymmetric padding, in a few different ways.

```css
.two-way-padding {
  padding: 15px 30px;
}

.asymmetric-padding {
  padding: 10px 20px 30px 40px;
}
```

If two values are passed, the first value is used for both vertical directions (top/bottom), and the second value is used for horizontal directions (left/right).

If all 4 values are passed, it applies them in a specific order: top, right, bottom, left.

The easiest way to remember this order is to picture a clock. We start at the top (12:00), and go clockwise for the remaining values:

![Illustration of a clock, with labeled cardinal directions](../../images/02_rendering_logic_i_05_01_illustration_of_a_clock_with_labeled_cardinal_directions.png)

When fewer than 4 values are passed, it "fills in the gaps". If you pass it two values, it mirrors the top to the bottom, and the right to the left. With only 3 values, we set top/right/bottom explicitly, and mirror the right value to the left.

> Beyond padding
>
> This pattern is shared amongst other CSS properties that have shorthand values. For example:
>
> - margin (
>
>   margin: 10px 20px 30px 40px
>
>   )
> - border-style (
>
>   border-style: dotted solid dashed solid
>
>   )
>
> A similar pattern is used for properties that affect corners, like `border-radius`; the pattern is `top-left`, `top-right`, `bottom-right`, `bottom-left`. It follows a clockwise pattern starting from the top-left.

## Overwriting values

Let's say we want to produce an element with only 3 padded sides:

48px

48px

48px

We could do this with our shorthand property:

```css
.box {
  padding: 48px 48px 0;
}
```

There is another way to represent the same intent, which is arguably clearer:

```css
.box {
  padding: 48px;
  padding-bottom: 0;
}
```

"Long-form" properties can *overwrite* the relevant value in shorthand properties. The effect is the same, but it's a bit more semantic; instead of a random string of numbers, we're declaring that we want 48px of padding, hold the bottom.

**Please note:** the order matters! The overwrite has to come *after* the shorthand, otherwise it won't have any effect.

```css
.box {
  /*
    🙅‍♀️ because `padding-bottom` comes first,
    it will be overwritten by the shorthand.
  */
  padding-bottom: 0;
  padding: 48px;
}
```
