# Aspect Ratio

An aspect ratio is width divided by height. `16 / 9` means that for every 16 units of inline size, the box needs 9 units of block size.

```css
.media-frame {
  inline-size: 100%;
  aspect-ratio: 16 / 9;
}
```

The ratio supplies a preferred relationship between dimensions; it is most useful when at least one dimension is automatic.

## Sizing a box from one dimension

```html
<img
  class="gallery-image"
  src="../../images/07_typography_and_media_01_cover.png"
  alt="Abstract typography and media shapes"
  width="1200"
  height="675"
/>
```

```css
.gallery-image {
  inline-size: min(100%, 36rem);
  aspect-ratio: 1;
  object-fit: cover;
}
```

The inline size is known, so `aspect-ratio: 1` calculates an equal block size. `object-fit: cover` then crops the non-square image inside that square box.

If both axes are definite, they win:

```css
.fixed {
  inline-size: 20rem;
  block-size: 10rem;
  aspect-ratio: 1; /* Does not override the two definite sizes. */
}
```

If neither axis has a usable size or constraint, a ratio alone does not necessarily make the box expand. The surrounding layout still needs a basis such as width, flex growth, grid track size, or content.

## Natural and preferred ratios

Images normally have a natural ratio from their file. HTML `width` and `height` attributes let the browser reserve that same ratio before the file loads:

```html
<img src="/images/landscape.jpg" alt="A mountain lake" width="1600" height="900" />
```

This is the best default for layout stability. The attributes describe intrinsic dimensions; CSS can still render the image at any responsive size.

For a replaced element, `auto` can be combined with a fallback ratio:

```css
img {
  aspect-ratio: auto 16 / 9;
}
```

The specified ratio is available before a natural ratio is known. Once the image provides its natural ratio, `auto` allows that natural ratio to take precedence.

Use a forced ratio only when the design accepts cropping or empty space. Otherwise preserve the image's natural proportions with `block-size: auto`.

## Ratio, padding, and borders

The box selected by `box-sizing` participates in the ratio:

```css
.poster {
  box-sizing: border-box;
  inline-size: 20rem;
  aspect-ratio: 3 / 4;
  padding: 1rem;
  border: 0.5rem solid;
}
```

With `border-box`, the outer border box follows `3 / 4`. With the default `content-box`, padding and border are added outside the ratio-sized content box.

Minimum and maximum sizes still constrain the result:

```css
.preview {
  inline-size: 100%;
  min-block-size: 12rem;
  max-block-size: 28rem;
  aspect-ratio: 16 / 9;
}
```

When a constraint conflicts with the ratio, the constraint can win. Overflowing content can also force a box larger unless it is allowed to wrap, scroll, or clip.

The detailed sizing rules are defined in [CSS Box Sizing](https://www.w3.org/TR/css-sizing-4/#aspect-ratio).

## Flexbox and Grid

`aspect-ratio` participates in automatic sizing, but it does not replace layout:

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
  gap: 1rem;
}

.gallery img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
```

Grid chooses each track's inline size. The ratio derives the image's block size, and `object-fit` handles the pixels inside the box.

In Flexbox, content-based automatic minimum sizes can still restrict shrinking. Put `min-inline-size: 0` on the direct flex item when its content forces unwanted overflow.

## Legacy percentage-padding fallback

Before `aspect-ratio`, percentage block padding was used because percentage padding is resolved from the containing block's inline size. A `56.25%` block-start padding creates `9 / 16` of the width:

```html
<div class="legacy-frame">
  <img src="/images/landscape.jpg" alt="A mountain lake" />
</div>
```

```css
.legacy-frame {
  position: relative;
  block-size: 0;
  padding-block-start: 56.25%;
}

.legacy-frame > img {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
}
```

The wrapper has a zero content height plus percentage padding:

| Rendered frame | Box model |
| --- | --- |
| ![A ratio frame highlighted over an image](../../images/07_typography_and_media_16_01_screenshot_of_the_results_pane_showing_the_image_with_a_green_box_overlay.png) | ![The frame's padding in developer tools](../../images/07_typography_and_media_16_02_screenshot_of_the_developer_tools_box_visualization.png) |

This fallback adds positioning and wrapper complexity. Use it only for an explicitly supported legacy engine. Modern code should prefer `aspect-ratio`; if the ratio is cosmetic, an unsupported engine can simply use the image's natural height.

## Practice: stable profile cards

```html
<article class="profile-card">
  <img
    src="../../images/07_typography_and_media_01_cover.png"
    alt="Abstract cover used as the profile artwork"
    width="1200"
    height="675"
  />
  <div>
    <h2>Media systems</h2>
    <p>Predictable boxes before every asset arrives.</p>
  </div>
</article>
```

```css
.profile-card {
  inline-size: min(100%, 22rem);
  overflow: hidden;
  border: 1px solid hsl(220deg 15% 80%);
  border-radius: 1rem;
}

.profile-card > img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.profile-card > div {
  padding: 1rem;
}
```

The HTML dimensions reserve the natural ratio during loading. CSS intentionally changes the visible frame to `4 / 3`, and `object-fit` makes the crop predictable.
