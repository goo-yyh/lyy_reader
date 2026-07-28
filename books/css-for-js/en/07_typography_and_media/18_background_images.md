# Background Images

A CSS background paints behind an element's content. It does not add document content, alternative text, or natural dimensions. Use it for decoration; use `<img>` when the image itself carries meaning.

```css
.banner {
  min-block-size: 18rem;
  background-color: hsl(220deg 30% 20%);
  background-image: url("/images/texture.png");
}
```

Without `min-block-size`, padding, or content, the background does not make the element tall.

## Size and position

```css
.hero {
  background-image: url("/images/landscape.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
```

- `cover` preserves the image ratio and fills the background positioning area, cropping overflow.
- `contain` preserves the ratio and shows the whole image, leaving uncovered space.
- explicit values such as `12rem auto` set width and derive height.
- `background-position` chooses which part remains visible when cropping occurs.

The same fitting idea appears in `object-fit`, but the semantic and sizing behavior differ. A background never contributes its resource's natural size to layout.

## Repetition

The initial behavior repeats an image in both axes. Repeating assets should be designed so their edges tile cleanly:

```css
.pattern {
  background-image: url("/images/dot.svg");
  background-size: 4rem 4rem;
  background-repeat: repeat;
}
```

Other useful values:

```css
.horizontal {
  background-repeat: repeat-x;
}

.distributed {
  background-repeat: space;
}

.rescaled {
  background-repeat: round;
}

.single {
  background-repeat: no-repeat;
}
```

`space` preserves tile size and distributes leftover space between complete tiles. `round` adjusts tile size so a whole number fits. If exact artwork scale matters, prefer `repeat` and accept partial edge tiles.

## High-density background assets

Unlike `<img>`, a background has no `srcset`. Use `image-set()` for equivalent artwork at different pixel densities:

```css
.logo-pattern {
  background-image: url("/images/logo-pattern.png");
  background-image: image-set(
    url("/images/logo-pattern.png") 1x,
    url("/images/logo-pattern@2x.png") 2x
  );
  background-size: 6rem 6rem;
}
```

The first declaration is a baseline. A supporting browser can choose an `image-set()` candidate for its resolution. `background-size` describes the CSS-pixel tile size; without it, the `2x` bitmap could appear physically larger instead of sharper.

Do not use resolution media queries to guess a single “best” file when `image-set()` can express candidate density directly. Media queries remain useful when the composition itself changes at a layout breakpoint.

`image-set()` is defined in [CSS Images](https://www.w3.org/TR/css-images-4/#image-set-notation).

## Multiple layers

Separate layers with commas. The first layer is painted closest to the user:

```css
.card {
  background-image:
    linear-gradient(hsl(220deg 40% 10% / 0.65), hsl(220deg 40% 10% / 0.65)),
    url("/images/city.jpg");
  background-position: center, center;
  background-size: cover, cover;
  background-repeat: no-repeat, no-repeat;
  background-color: hsl(220deg 40% 10%);
}
```

The translucent gradient improves text contrast, while `background-color` provides a fallback if the image fails. Test contrast across the lightest and darkest possible image regions; an overlay is not proof by itself.

The shorthand can combine a layer's position and size with `/`:

```css
.card {
  background:
    linear-gradient(hsl(220deg 40% 10% / 0.65), hsl(220deg 40% 10% / 0.65)),
    url("/images/city.jpg") center / cover no-repeat,
    hsl(220deg 40% 10%);
}
```

When the shorthand becomes hard to scan, use longhands. Maintainability is more valuable than saving declarations.

## Gradients are generated images

Gradients are valid `<image>` values and need no request:

```css
.generated-pattern {
  background-color: hsl(220deg 30% 12%);
  background-image:
    radial-gradient(circle at 20% 20%, hsl(190deg 80% 55% / 0.4) 0 8rem, transparent 8.1rem),
    linear-gradient(135deg, transparent 45%, hsl(280deg 70% 55% / 0.25) 45% 55%, transparent 55%);
}
```

![Examples of generated geometric patterns](../../images/07_typography_and_media_18_01_a_screenshot_of_8_geometric_patterns.png)

Generated backgrounds are resolution-independent, but complex full-screen gradients can still be costly to paint. Profile scrolling and animation on representative low-powered devices.

## Responsive composition

Change a decorative composition at a layout breakpoint with media queries:

```css
.campaign {
  background-image: url("/images/campaign-portrait.jpg");
  background-position: center top;
  background-size: cover;
}

@media (min-width: 50rem) {
  .campaign {
    background-image: url("/images/campaign-wide.jpg");
    background-position: 65% center;
  }
}
```

If those two files convey information rather than decoration, use `<picture>` instead so the content has semantics and an alternative.

## Accessibility and failure behavior

- Backgrounds may be omitted in print or forced-color modes.
- A background image cannot name a button or communicate a status by itself.
- Text needs a solid-color fallback with sufficient contrast.
- Empty decorative elements should not create confusing reading or focus order.
- Large fixed backgrounds can cause expensive repainting and uncomfortable motion.

The complete layer model is defined in [CSS Backgrounds and Borders](https://www.w3.org/TR/css-backgrounds-3/).

## Practice: a resilient hero

```html
<header class="media-hero">
  <div>
    <p class="eyebrow">Design systems</p>
    <h1>Media that supports the message</h1>
    <a href="/guide">Read the guide</a>
  </div>
</header>
```

```css
.media-hero {
  display: grid;
  min-block-size: min(42rem, 80svh);
  place-items: center;
  padding: 2rem;
  color: white;
  background:
    linear-gradient(
      120deg,
      hsl(230deg 45% 10% / 0.92),
      hsl(230deg 45% 10% / 0.45)
    ),
    url("../../images/07_typography_and_media_01_cover.png") center / cover
      no-repeat,
    hsl(230deg 45% 10%);
}

.media-hero > div {
  inline-size: min(100%, 60rem);
}

.media-hero h1 {
  max-inline-size: 14ch;
  font-size: clamp(2.5rem, 7vw, 6rem);
  line-height: 0.95;
  text-wrap: balance;
}

.media-hero a {
  display: inline-block;
  padding: 0.8rem 1rem;
  color: hsl(230deg 45% 10%);
  background: white;
}
```

The solid color and gradient preserve contrast if the bitmap is late or missing. The heading and link remain real content, while the background remains replaceable decoration.
