# Transforms

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/01-transforms

Over the last 8 modules, we've bumped into the `transform` property a couple times. As we start talking about animation, we need to become properly acquainted with this fella.

As the name implies, `transform` allows us to change a specified element in some way. It comes with a grab-bag of different transform functions that allow us to move and contort our elements in many different ways.

## Transform functions

### Translation

Translation allows us to move an item around:

transform: translate(

0

px

,

0

px

);

x

y

We can use `translate` to shift an item along in either axis: `x` moves side to side, `y` moves up and down. Positive values move down and to the right. Negative values move up and to the left.

Critically, *the item's in-flow position doesn't change*. As far as our layout algorithms are concerned, from Flow to Flexbox to Grid, this property has no effect.

For example: in this visualization, we have 3 children aligned using Flexbox. When we apply a transform to the middle child, the Flexbox algorithm doesn't notice, and keeps the other children in the same place:

transform: translate(

0

px

,

0

px

);

x

y

This is similar to how `top` / `left` / `right` / `bottom` work in positioned layout, with relatively-positioned elements.

When we want to move an element along a single axis, we can use `translateX` and `translateY`:

```css
.box {
  transform: translateY(20px);

  /* It's equivalent to: */
  transform: translate(0px, 20px);
}
```

There's one thing that makes `translate` ridiculously powerful, though. Something *totally unique* in the CSS language.

When we use a percentage value in `translate`, that percentage refers to *the element's own size*, instead of the available space in the parent container.

For example:

transform: translate(

0

%

,

0

%

);

x

y

Box width/height

Setting `transform: translateY(-100%)` moves the box up by its exact height, no matter what that height is, to the pixel.

Here's another example in code, showing how percentages vary between transforms and other CSS properties like `left`:

```html
<style>
  .relative.box {
    position: relative;
    left: 50%;
  }
  .transform.box {
    transform: translateX(50%);
  }
</style>

<div class="wrapper">
  <div class="relative box"></div>
  <div class="transform box"></div>
</div>
```

Here are the two scales that are being used:

![The playground above, with annotated scales](../../images/09_animations_02_01_the_playground_above_with_annotated_scales.png)

In the exercise below, we'll see why this is such a handy superpower!

With the magic of `calc`, we can even mix relative and absolute units:

transform:

translateX(calc(0% + 0px))

;

Percentage

Pixels

This allows us to add a "buffer", so that we can translate something by its own size *plus* a few extra pixels.

### Scale

Alright, let's look at another transform function!

`scale` allows us to grow or shrink an element:

transform: scale(

1

);

Ratio

Scale uses a unitless value that represents a *multiple*, similar to `line-height`. `scale(2)` means that the element should be 2x as big as it would normally be.

We can also pass multiple values, to scale the `x` and `y` axis independently:

transform: scale(

1, 1

);

x

y

At first glance, this might seem equivalent to setting `width` and `height`, but there's one big difference.

Check out what happens when our element has some text in it:

Hello World

transform: scale(

1, 1

);

x

y

The text scales up and down with the element. We aren't just transforming the size and shape of the box, we're transforming the *entire element* and all of its descendants.

> Simpler calculations
>
> This reveals an important truth about transforms: **elements are flattened into a texture**. All of these transforms essentially treat our element like a flat image, warping and contorting it as you might in Photoshop.
>
> Incidentally, this is why they're so important for animations!
>
> Think about how much work is required when we change something like `width`. All of the layout algorithms need to re-run, figuring out exactly where this element and all of its siblings should be. If the element has text inside, the line-wrapping algorithm needs to figure out if this new width affects the line breaks. Then, the paint algorithms run, figuring out which color every pixel needs to be, and filling it in.
>
> It's fine to do this once when the page loads, but when we animate something, we need to do all of those calculations *many many times a second*. With transforms, we can skip a bunch of steps. This means that the calculations run quicker, leading to smoother motion.
>
> We'll learn more about animation performance soon.

It may seem like a bummer that `scale` will stretch/squash the element's contents, but we can actually use this effect to our advantage. For example, check out this old-timey TV power animation:

![Old-timey black-and-white video, showing people walking in a city](../../images/09_animations_02_02_old_timey_black_and_white_video_showing_people_walking_in_a_city.gif)

transform:

scale(1, 1)

;

filter:

brightness(100%)

;

Power status

On

Off

For this animation, the squashing effect actually improves the effect!

And, if we *really* don't want our text to squash, we can apply an *inverse transform* to the child.

This is an advanced technique, far beyond the scope of this course, but know that it's possible to use `scale` to increase an element's size *without* distorting its children. Libraries like [Motion](https://motion.dev/) take advantage of this fact to build highly-performant animations without stretching or squashing.

### Rotate

You guessed it: `rotate` will rotate our elements:

transform: rotate(

0

deg

);

Rotation

We typically use the `deg` unit for rotation, short for degrees. But there's another handy unit we can use, one which might be easier to reason about:

transform: rotate(

0

turn

);

Rotation

The `turn` unit represents how many turns the element should make. 1 turn is equal to 360 degrees.

It's obscure, but well-supported; the `turn` unit goes all the way back to IE 9!

### Skew

Finally, `skew` is a seldom-used but pretty-neat transformation:

Hello World

transform:

skew(0deg)

;

Skew

As with `translate`, we can skew along either axis:

Hello World

transform:

skewX(0deg)

;

Skew

Axis

X

Y

Skew can be useful for creating diagonal decorative elements (à la [Stripe](https://stripe.com/)). With the help of `calc` and some trigonometry, it can also be used on elements without distorting the text! This technique is explored in depth in Nils Binder's awesome blog post, “[Create Diagonal Layouts Like It's 2020](https://9elements.com/blog/create-diagonal-layouts-like-it-s-2020/)”.

## Transform origin

Every element has an *origin*, the anchor that the transform functions execute from.

Check out how rotation changes when we tweak the transform origin:

transform:

rotate(0deg)

;

transform-origin:

center

;

Rotation

Transform Origin

center (default)

left top

25px bottom

0% 150%

center (default)

The transform origin acts as a pivot point!

It isn't exclusive to rotation, either; here's how it affects scale:

transform:

scale(1)

;

transform-origin:

center

;

Scale

Transform Origin

center (default)

left top

25px bottom

0% 150%

center (default)

This is useful for certain kinds of effects (for example, an element "growing out of" another one).

## Combining multiple operations

We can string together multiple transform functions by space-separating them:

transform:

translateX(0px) rotate(0deg)

;

Translate X

Rotation

**The order is important:** the transform functions will be applied sequentially. Check out what happens if we *reverse* the order:

transform:

rotate(0deg) translateX(0px)

;

Translate X

Rotation

The transform functions are applied from right to left, like composition in functional programming.

In the first demo, we rotate the element in its natural position, and then translate it along the X axis.

In this second demo, however, we translate the element first. When we apply the rotation, it rotates *around its origin*, which hasn't changed.

Here's the same demo, but with the origin shown:

transform:

rotate(0deg) translateX(0px)

;

transform-origin:

center

;

Rotation

Translate X

Transform Origin

center (default)

left top

25px bottom

0% 150%

center (default)

We can use this to our advantage:

```html
<style>
  @keyframes orbit {
    from {
      transform:
        rotate(0deg)
        translateX(80px);
    }
    to {
      transform:
        rotate(360deg)
        translateX(80px);
    }
  }
  
  @media (prefers-reduced-motion: no-preference) {
    .moon {
      animation: orbit 6000ms linear infinite;
    }
  }
</style>

<div class="wrapper">
  <div class="planet"></div>
  <div class="moon"></div>
</div>
```

In this example, we start by positioning the moon in the dead center of the planet. Our animation will shift it 80px to the right, and then cause it to rotate in a circle. Because the moon's origin is still in the center of the planet, it orbits around at a distance.

We'll learn more about keyframe animations shortly.

## Inline elements

One common gotcha with transforms is that they don't work with inline elements in Flow layout.

```html
<style>
  .inline-fella {
    /* Doesn't work :( */
    transform: rotate(-10deg);
  }
</style>

<p>
  Why
  <span class="inline-fella">Hello</span>
  there!
</p>
```

Remember, inline elements go with the flow. Their goal is to wrap around some content with as little disruption as possible. Transforms aren't their cup of tea.

The easiest fix is to switch it to use `display: inline-block`, or to use a different layout mode (eg. Flexbox or Grid).
