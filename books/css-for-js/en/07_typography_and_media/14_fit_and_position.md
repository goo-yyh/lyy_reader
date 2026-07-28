# Fit and Position

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/14-img-fit

It's important to understand that the `<img>` tag is fundamentally *weird*.

`img` is known as a "replaced element". Unlike other DOM nodes, the browser replaces the `<img>` tag with a foreign entity: the image itself. Images aren't like other DOM nodes, and they don't always follow the rules.

For example, images are inline elements, and inline elements "go with the flow"; we generally can't give an inline element a `height`, since that would mess with the layout. And yet, images can be given a height.

Images come with their own intrinsic size, based on the dimensions of the image file. In this example, our image has a natural size of 400 × 300:

Images also have an *intrinsic aspect ratio*. This means that if we only supply one dimension, either `width` or `height`, the other dimension scales up or down as-needed, to preserve the aspect ratio:

Even though we haven't set a `height`, it scales down to 150px, to preserve the same proportions.

What happens if we provide both a width *and* a height? What if it doesn't match the image's natural aspect ratio?

By default, the image will distort, stretching like a sock being pulled over a foot:

```html
<style>
  img {
    width: 200px;
    height: 250px;
  }
</style>

<img
  alt="Blank image showing its own measurements, 400 by 300"
  src="https://courses.joshwcomeau.com/cfj-mats/size-400-300.png"
/>
```

This may seem like a weird decision for the browser to make, but there isn't really a "right" answer. It's impossible to display an image accurately when we change its proportions. Something's gotta give.

That said, this default behaviour is almost never what we want it to do. A better alternative in most cases is to crop the image, trimming off any excess that can't fit in the specified rectangle.

For many years, this was only possible with background images. Fortunately, modern CSS includes a couple tools that can help us out in this case. First, let's look at `object-fit`:

> Video skipped.

Here's the widget from the video:

![Blank image showing its own measurements, 400 by 300](../../images/07_typography_and_media_14_01_blank_image_showing_its_own_measurements_400_by_300.png)

object-fit

fill (default)

contain

cover

none

Show image “ghost”

Yes

No

> “Object”?
>
> The `object-fit` property works on images, but it isn't exclusive to images: it can also be used on `<video>` tags!
>
> In general, it's less relevant with videos, but it can come in handy when working with "video GIFs" (short videos that look/act like animated GIFs, but come in at a fraction of the size).

### Object Position

When using an `object-fit` value like `cover`, the browser will crop our image so that we see the very center of the image, and trim off the edges. But in some cases, we'll want to use a different anchor point.

`object-position` lets us specify how the image should be translated or cropped within its available space. It's very similar to `background-position`, if you're familiar with that property.

In its purest form, `object-position` takes two numbers: one for the horizontal offset, and one for the vertical offset. Play around with the horizontal position here, with the different `object-fit` values, to get a sense of how it works:

![Blank image showing its own measurements, 400 by 300](../../images/07_typography_and_media_14_02_blank_image_showing_its_own_measurements_400_by_300.png)

object-fit

fill

contain

cover

none

object-position

We can also use keywords:

```css
.thing {
  /* Anchor to the top-left corner */
  /* Same as "0% 0%" */
  object-position: left top;
}
```

> Browser support
>
> The `object-fit` and `object-position` properties are supported across every browser except Internet Explorer, [according to caniuse](https://caniuse.com/object-fit).
>
> The good news is that images will still work for IE users, they'll just be a bit stretched.

## Exercises

### Swoops

One of my little design tricks is to use SVG swoops like this one for decorative effect:

![Decorative blue swoops](../../images/07_typography_and_media_14_03_decorative_blue_swoops.svg)

I generally want this image to grow wider and wider on larger monitors. On smaller devices, though, it looks a bit *too* swoopy, so I'd prefer to crop it.

Here's the effect we're after:

Update the playground to achieve this result:

```html
<style>
  body {
    margin: 0;
    padding: 0;
  }

  img {
    width: 100%;
    /* TODO */
  }
</style>

<img
  alt=""
  src="https://courses.joshwcomeau.com/cfj-mats/swoops.svg"
/>
```

> The right solution
>
> There are lots of valid solutions to this problem, but for this exercise, you should try to solve it using the tools we've been learning about in this lesson. You shouldn't need to use media queries, or `overflow: hidden`.

**Solution:**

> Video skipped.

> Scaling and vector images
>
> You may be wondering: isn't it bad to have an image stretch like this, growing to any possible size? Won't it get pixellated and blurry on large monitors?
>
> This is indeed a concern for raster images, formats like `jpg`, `gif`, and `png`. The swoops above, however, are stored as SVGs. One of the neat things about SVG images is that they can grow to any size without loss of quality. As we saw in the previous lesson, SVGs contain instructions for how to draw the image, not raw color values for individual pixels.
