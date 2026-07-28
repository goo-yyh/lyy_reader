# Fitting and Positioning Images

An image has natural dimensions, while its `<img>` element has a CSS content box. When those aspect ratios differ, `object-fit` determines how the image data fits inside the box.

![A 400 by 300 image resource](../../images/07_typography_and_media_14_01_blank_image_showing_its_own_measurements_400_by_300.png)

```html
<img
  class="thumbnail"
  src="../../images/07_typography_and_media_14_01_blank_image_showing_its_own_measurements_400_by_300.png"
  alt="A diagram labelled 400 by 300"
  width="400"
  height="300"
/>
```

```css
.thumbnail {
  inline-size: 18rem;
  block-size: 10rem;
  object-fit: cover;
}
```

The CSS box is `18 / 10`, while the image is `4 / 3`; a decision is required.

## The `object-fit` values

```css
.fill {
  object-fit: fill;
}

.contain {
  object-fit: contain;
}

.cover {
  object-fit: cover;
}

.natural {
  object-fit: none;
}

.smaller-only {
  object-fit: scale-down;
}
```

- `fill` is the initial value. It stretches independently in both axes and can distort the image.
- `contain` preserves the ratio and shows the whole image, leaving unused space when necessary.
- `cover` preserves the ratio and fills the box, cropping overflow.
- `none` draws at the natural size without scaling.
- `scale-down` chooses whichever is smaller: the result of `none` or `contain`.

`object-fit` changes the rendered object, not the element's dimensions. The border, background, and layout size still belong to the `<img>` box.

For product photos and editorial images, prefer `contain` when the entire object matters. Use `cover` for consistently shaped thumbnails only when cropping is acceptable.

## Choose the focal point with `object-position`

The default position is `50% 50%`, the center. Move the crop when the subject is elsewhere:

```css
.portrait {
  inline-size: 16rem;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 65% 30%;
}
```

The first component positions the object horizontally; the second positions it vertically. Keywords are often clearer:

```css
.portrait {
  object-position: right top;
}
```

Reusable image data can expose a focal point:

```html
<img
  class="crop"
  style="--focal-x: 72%; --focal-y: 28%"
  src="/images/musician.jpg"
  alt="A cellist performing on stage"
  width="1200"
  height="800"
/>
```

```css
.crop {
  inline-size: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: var(--focal-x, 50%) var(--focal-y, 50%);
}
```

If a crop removes information needed to understand the image, repositioning is not enough. Provide a purpose-made crop through `<picture>` art direction or show the complete image.

The sizing algorithm is specified in [CSS Images](https://www.w3.org/TR/css-images-4/#the-object-fit).

## `background-size` is related but not equivalent

`background-size: cover` and `background-position` use a similar fitting model for CSS backgrounds. The semantic choice still comes first:

- content image: `<img>` plus `object-fit`;
- decorative layer: `background-image` plus `background-size`.

Switching to a background only to get cropping discards image semantics, alternative text, natural dimensions, and responsive image features.

## Practice: scalable decorative swoops

The SVG below should span the entire hero width, stay at the bottom, and crop symmetrically without stretching:

```html
<section class="hero">
  <div class="hero__content">
    <h1>Design systems that bend without breaking</h1>
    <p>Stable content, flexible presentation.</p>
  </div>

  <img
    class="hero__swoops"
    src="../../images/07_typography_and_media_14_03_decorative_blue_swoops.svg"
    alt=""
  />
</section>
```

```css
.hero {
  position: relative;
  display: grid;
  min-block-size: 28rem;
  place-items: center;
  overflow: clip;
  color: white;
  background: hsl(225deg 70% 35%);
}

.hero__content {
  position: relative;
  z-index: 1;
  max-inline-size: 40rem;
  padding: 2rem;
  text-align: center;
}

.hero__swoops {
  position: absolute;
  inset: auto 0 0;
  inline-size: 100%;
  block-size: 45%;
  object-fit: cover;
  object-position: center bottom;
  pointer-events: none;
}
```

The SVG can scale without raster blur. `alt=""` is correct because the swoops do not add content, and `pointer-events: none` prevents the layer from blocking interaction.
