# Images

An `<img>` is a replaced element: the browser lays out an HTML box, then paints an external image inside it. Good image markup must communicate meaning, reserve space, and survive a failed or delayed request.

## The essential attributes

```html
<img
  src="/images/team-at-work.jpg"
  alt="Two engineers reviewing a circuit board"
  width="1200"
  height="800"
/>
```

- `src` identifies the default image resource.
- `alt` provides a text alternative appropriate to this context.
- `width` and `height` declare the intrinsic dimensions and let the browser reserve the `1200 / 800` aspect ratio before bytes arrive.

CSS can still make the image fluid:

```css
img {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

`display: block` removes the baseline gap that inline images inherit from text layout. `block-size: auto` preserves the intrinsic ratio when CSS changes the inline size.

## Write alternatives by purpose

Alternative text is not a generic visual caption. It replaces the image's function in the surrounding content.

### Informative image

```html
<img
  src="/images/weather-map.png"
  alt="Heavy rain is forecast along the eastern coast"
  width="960"
  height="640"
/>
```

Include information the reader needs here. Avoid filler such as “image of”; assistive technology already announces the element as an image.

### Decorative image

```html
<img src="/images/flourish.svg" alt="" width="240" height="40" />
```

An empty `alt=""` intentionally removes a decorative image from the accessibility tree. Omitting `alt` is different: user agents may expose the filename or treat the image as missing an alternative.

The distinction depends on context. A city skyline may be decorative in a banner, informative in a travel article, or functional when it is the only content of a link. The author must judge why it appears.

### Functional image

When an image is the only content of a link or button, describe the action or destination:

```html
<a href="/">
  <img src="/images/acme-mark.svg" alt="Acme home" width="160" height="48" />
</a>
```

If visible text already names the same link, use an empty alternative on the adjacent image to avoid repetition.

### Complex image

A chart needs more than a sentence when its values matter:

```html
<figure>
  <img
    src="/images/quarterly-sales.png"
    alt="Quarterly sales rise each quarter"
    width="960"
    height="540"
  />
  <figcaption>
    Sales increased from $1.2 million in Q1 to $2.1 million in Q4. The following
    table contains every quarterly value.
  </figcaption>
</figure>
```

Provide the detailed values in nearby HTML as a table or structured list. Everyone benefits from selectable, translatable data.

WAI documents the empty-alternative pattern in its [decorative image guidance](https://www.w3.org/WAI/tutorials/images/decorative/).

## Loading and priority

Below-the-fold images can defer network and decoding work:

```html
<img
  src="/images/customer-story.jpg"
  alt="A baker placing bread on a cooling rack"
  width="1200"
  height="800"
  loading="lazy"
  decoding="async"
/>
```

Do not lazy-load the likely largest image in the first viewport. For a single critical hero, an explicit priority hint can help:

```html
<img
  src="/images/hero.jpg"
  alt="A solar-powered house at sunrise"
  width="1600"
  height="900"
  fetchpriority="high"
/>
```

`loading`, `decoding`, and `fetchpriority` are hints; the browser still schedules work. Marking many images high priority makes the hint meaningless and can delay CSS or fonts.

The current image model and loading attributes are defined in the [HTML Standard](https://html.spec.whatwg.org/multipage/images.html).

## `<img>` or CSS background?

Use `<img>` when the image:

- conveys content;
- needs alternative text or a caption;
- should be selectable, printable, or discoverable as a document image;
- contributes natural dimensions to layout;
- is the subject of responsive image selection.

Use a CSS background when the image is purely presentational, such as a texture, border treatment, or layered hero decoration. Background images have no `alt`, contribute no intrinsic size, and may not print.

This dashboard logo is content because it identifies the product:

![A dashboard with a product mark in the header](../../images/07_typography_and_media_13_01_screenshot_of_a_web_application_dashboard_with_a_company_logo_in_the_top_left.png)

Visual complexity does not change the semantic test. A decorative photograph can be a background; a simple one-color status symbol may need meaningful HTML.

## Failure and user preferences

Test with image requests blocked:

- informative images should leave useful alternatives;
- layout should not collapse because dimensions were reserved;
- controls must not depend on a background image for their label;
- text over imagery must remain readable if the image is missing;
- dark, forced-color, and print modes need intentional fallbacks.

An `alt` string is visible when an image fails, but its rendering is not a reliable layout surface. Keep critical instructions as real text.

## Practice: a resilient feature figure

```html
<figure class="feature-figure">
  <img
    src="../../images/07_typography_and_media_01_cover.png"
    alt="Abstract typography and media shapes"
    width="1200"
    height="675"
    loading="lazy"
    decoding="async"
  />
  <figcaption>
    Text, icons, and images all participate in layout and accessibility.
  </figcaption>
</figure>
```

```css
.feature-figure {
  max-inline-size: 48rem;
  margin-inline: auto;
}

.feature-figure img {
  display: block;
  inline-size: 100%;
  block-size: auto;
  border-radius: 0.75rem;
}

.feature-figure figcaption {
  margin-block-start: 0.5rem;
  color: hsl(220deg 10% 35%);
  font-size: 0.9rem;
}
```

The dimensions reserve space; the CSS scales the image; the alternative carries its useful meaning; and the caption remains ordinary document text.
