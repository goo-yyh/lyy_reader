# Background Images

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/17-background-images

As CSS has evolved, the `<img>` tag has grown much more flexible and powerful, but there's one thing that it can't do: tile the image. When we have a repeating pattern, we'll need to use a CSS background image instead.

Let's look at an example:

By default, a background image will be rendered at its native size, and then tiled across the element.

There's a problem with this, though. As we've discussed, most monitors are "high DPI". If we render an image at its natural size, it'll look blurry and fuzzy, since a single software pixel is being stretched across multiple hardware pixels.

To keep things crisp, we'll need to provide different images for different devices, scaling up based on the pixel ratio. When it comes to background images, we can do this with a media query, `min-resolution`:

The `min-resolution` media query has [very good browser support](https://caniuse.com/css-media-resolution) nowadays. If you need to support older versions of Safari (specifically earlier than Safari 16, released in 2022), you should also add a fallback query using `-webkit-min-device-pixel-ratio`.

Notice that we also need to specify a `background-size` in pixels; otherwise, our high-DPI images will render in their native size, producing much larger images without any additional clarity. The `background-size` should match the width of the standard 1x image.

## Fit and positioning

The `background-size` property also accepts certain keyword values, just like `object-fit`. For example, we can choose to have our background image cover the element:

```html
<style>
  body {
    background-image:
      url('https://courses.joshwcomeau.com/cfj-mats/geometric-pattern.png');
    background-size: cover;
  }
</style>

<main>
  <h1>Hello World</h1>
</main>
```

In fact, the `object-fit` property was inspired by `background-size`. It was added to the specification when the authors realized that developers were using background images instead of `<img>` tags specifically for the `background-size` property.

There's also `background-position`, which works just like `object-position`.

## Background repeat

By default, the background image will be tiled side-by-side, top-to-bottom. In most cases, this is fine, but it does mean that the pattern will be truncated at the bottom and on the right.

The `background-repeat` property allows us to tweak this algorithm. There are two additional options that can be used:

```html
<style>
  .demo {
    margin-bottom: 32px;
    margin-top: 16px;
    height: 175px;
    background-size: 75px 75px;
    background-repeat: repeat;
    background-color: hsl(220deg 100% 50%);
    background-image: url('https://courses.joshwcomeau.com/cfj-mats/yellow-circle.svg')
  }

  .space {
    background-repeat: space;
  }

  .round {
    background-repeat: round;
  }
</style>

<h2>Background-repeat: repeat</h2> (default)
<div class="demo"></div>

<h2>Background-repeat: round</h2>
<div class="demo round"></div>

<h2>Background-repeat: space</h2>
<div class="demo space"></div>
```

`round` will scale the image up or down, to avoid having the image cut off at the bottom or the right. It preserves the aspect ratio.

`space` won't tweak the size of the image. Instead, it'll leave gaps between the images.

## Generative backgrounds

In addition to accepting the URL to an image file, the `background-image` property also accepts gradients.

We'll explore gradients more in a future module, but I wanted to share this neat resource: pure-CSS background patterns, generated using very-clever gradients.

- “Magic Pattern” CSS background patterns

![A screenshot of 8 geometric patterns](../../images/07_typography_and_media_18_01_a_screenshot_of_8_geometric_patterns.png)
