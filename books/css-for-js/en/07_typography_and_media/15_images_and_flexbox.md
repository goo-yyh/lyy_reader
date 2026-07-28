# Images in Flexbox

An `<img>` can be a flex item. Its natural dimensions then contribute to `flex-basis: auto`, while the default `flex-shrink: 1` allows the item to become smaller when space is tight. This combination is useful, but it can be surprising when the design expects fixed artwork.

## Decide whether the image may flex

A fixed avatar should not shrink:

```html
<div class="profile">
  <img
    class="avatar"
    src="/images/ada.jpg"
    alt=""
    width="256"
    height="256"
  />
  <div>
    <h2>Ada Lovelace</h2>
    <p>Mathematician and writer</p>
  </div>
</div>
```

```css
.profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.avatar {
  flex: none;
  inline-size: 5rem;
  block-size: 5rem;
  border-radius: 50%;
  object-fit: cover;
}

.profile > div {
  min-inline-size: 0;
}
```

`flex: none` is equivalent to `0 0 auto`; the avatar keeps its requested size. `min-inline-size: 0` lets the text column shrink and wrap rather than forcing the whole row to overflow.

Decorative or redundant avatar alternatives can be empty. If the avatar is the only place the person's name appears, its alternative must identify them.

## Let fluid images fill a flex item

For a responsive editorial layout, flex a wrapper and make the image fill it:

```html
<section class="feature">
  <figure class="feature__media">
    <img
      src="../../images/07_typography_and_media_01_cover.png"
      alt="Abstract typography and media shapes"
      width="1200"
      height="675"
    />
  </figure>

  <div class="feature__copy">
    <h2>Media belongs to layout</h2>
    <p>
      The wrapper controls the column. The image follows its wrapper without
      losing its natural proportion.
    </p>
  </div>
</section>
```

```css
.feature {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: center;
}

.feature__media {
  flex: 1 1 20rem;
  min-inline-size: 0;
  margin: 0;
}

.feature__media img {
  display: block;
  inline-size: 100%;
  block-size: auto;
}

.feature__copy {
  flex: 1 1 24rem;
  min-inline-size: 0;
}
```

The wrapper is the flex item and owns flexible sizing. The image uses `inline-size: 100%` and `block-size: auto`, so its rendered dimensions follow that column while preserving its intrinsic ratio.

## Equal visual frames

Cards often need equal image frames despite different image ratios:

```css
.card-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 15rem;
  min-inline-size: 0;
}

.card img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
```

Flexbox sizes the card; `aspect-ratio` sizes the image box; `object-fit` controls cropping inside it. These are three different responsibilities.

If both `inline-size` and `block-size` are explicitly fixed and the image uses the default `object-fit: fill`, the content may stretch. Add `object-fit: cover` or `contain` intentionally.

## Automatic minimum sizes

Flex items can retain a content-based automatic minimum. A long URL, unbroken title, or natural image width may keep a row wider than its container.

Apply the reset to the flex item that needs to shrink:

```css
.media-object__body {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
```

Do not scatter `min-width: 0` over every descendant. Inspect which direct flex item owns the unwanted minimum.

The flex sizing algorithm is defined in [CSS Flexible Box Layout](https://www.w3.org/TR/css-flexbox-1/).

## Practice: a responsive book feature

Build a two-column feature that becomes one column naturally. The image must never fall below `18rem` while two columns fit, but it must still fit a viewport narrower than that.

```html
<main class="book-feature">
  <figure class="book-feature__art">
    <img
      src="../../images/07_typography_and_media_01_cover.png"
      alt="Colorful abstract cover for a typography guide"
      width="1200"
      height="675"
    />
  </figure>

  <section class="book-feature__reviews">
    <h1>Typography for resilient interfaces</h1>
    <blockquote>
      “A clear explanation of how content, metrics, and layout work together.”
    </blockquote>
    <button type="button">Read a sample</button>
  </section>
</main>
```

```css
.book-feature {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
}

.book-feature__art {
  flex: 1 1 18rem;
  min-inline-size: min(18rem, 100%);
  margin: 0;
}

.book-feature__art img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.book-feature__reviews {
  flex: 2 1 24rem;
  min-inline-size: 0;
}

.book-feature__reviews h1 {
  overflow-wrap: anywhere;
  text-wrap: balance;
}
```

`min-inline-size: min(18rem, 100%)` preserves the intended artwork width when possible without overflowing a narrower viewport.
