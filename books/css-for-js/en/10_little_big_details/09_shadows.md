# Shadows

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03-shadows

In the real world, shadows are *everywhere*. They give our environment a sense of lighting and depth.

We want our web applications to feel tangible and real, and shadows are an important piece of the puzzle!*

Like so much in CSS, the shadow rabbit hole goes surprisingly deep. In this lesson, we'll learn how to use shadows effectively, and pick up some neat tricks along the way!

## Tools of the trade

There are three main ways to apply shadows in CSS: `box-shadow`, `text-shadow`, and `filter: drop-shadow`.

### box-shadow

`box-shadow` is the most common way to apply shadows in CSS.

It's based on the box model. When you apply `box-shadow` to an element, that element's box will cast a simulated shadow behind it.

Here's a quick demonstration:

`box-shadow` is most commonly called with 4 arguments:

1. Horizontal offset
2. Vertical offset
3. Blur radius
4. Color

The blur radius is the strength of the blurring effect.

The color can be any valid color value, but I strongly recommend using `hsl`/`hsla`. Using a solid color like `black` produces a *very* aggressive shadow. We want to be more subtle than that.

### filter: drop-shadow

As we've seen, the `filter` property allows us to access SVG filter mechanics from within the CSS language. `drop-shadow` is one of those filters!

At first blush, it looks quite a bit like `box-shadow`:

```html
<style>
  .card {
    filter: drop-shadow(
      2px 4px 8px hsl(0deg 0% 0% / 0.25)
    );
  }
</style>

<article class="card">
  <h2>Hello World</h2>
</article>
```

The API looks quite similar: it also accepts 4 values, of the same types, in the same order. They aren't quite the same thing, though.

Under the hood, the `drop-shadow` filter function uses *Gaussian blurring*. This is a different mathematical way of calculating blur, and it produces slightly different results. Instead of a simple blur radius, the third argument specifies a “standard deviation”:

## Hi!

Shadow

filter

box-shadow

none

Notice that `filter` produces a softer, more-blended shadow.

Both shadow techniques come with their own trade-offs, and both can do things that the other can't. We'll explore them in this lesson.

### text-shadow

`text-shadow` is a shadow that applies only to the typography within the selected element.

```html
<style>
  p {
    text-shadow:
      2px 4px 8px hsl(0deg 0% 0% / 0.25);
  }
</style>

<p>
  This text has a subtle shadow!
</p>
```

One of the most common use cases for `text-shadow` is to increase the contrast between light-coloured text and a light background. We'll see examples of this a bit later on. For the next couple lessons, we'll focus primarily on `box-shadow` and `filter: drop-shadow`.
