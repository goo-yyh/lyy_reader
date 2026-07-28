# Responsive Images

A responsive image gives the browser enough information to choose an appropriate file before downloading the image bytes. The choice can account for rendered slot width, device-pixel ratio, supported format, and art direction.

Responsive markup does not replace image optimization. Every candidate still needs correct dimensions, compression, color profile, and visual quality.

## Density descriptors

When an image always renders at one CSS size, provide density variants:

```html
<img
  src="/images/avatar-320.jpg"
  srcset="/images/avatar-320.jpg 1x, /images/avatar-640.jpg 2x"
  alt="Nora smiling"
  width="320"
  height="320"
/>
```

`1x` and `2x` describe resource pixel density, not a media-query breakpoint. A browser can choose the candidate appropriate for display density, zoom, and its own loading policy.

All density candidates must depict the same content at the same aspect ratio. The descriptors must match the files; a `640 × 640` file labelled `2x` is appropriate for a `320 × 320` slot.

## Width descriptors and `sizes`

When the rendered width changes with layout, describe each file's intrinsic width:

```html
<img
  src="/images/forest-800.jpg"
  srcset="
    /images/forest-480.jpg 480w,
    /images/forest-800.jpg 800w,
    /images/forest-1200.jpg 1200w,
    /images/forest-1600.jpg 1600w
  "
  sizes="
    (min-width: 64rem) 50vw,
    (min-width: 40rem) 75vw,
    100vw
  "
  alt="Morning light entering a pine forest"
  width="1600"
  height="1067"
/>
```

`480w` means the file is 480 resource pixels wide. `sizes` predicts the **rendered slot width in CSS pixels**:

- at `64rem` and wider, the image occupies about half the viewport;
- from `40rem`, it occupies about three quarters;
- otherwise it occupies the viewport width.

The browser combines that slot estimate with display density and chooses a candidate. It does not simply take the first matching URL.

Keep `sizes` aligned with CSS. If CSS limits the image to `40rem` but `sizes` says `100vw` on a wide desktop, the browser may download an unnecessarily large candidate:

```css
.article-image {
  display: block;
  inline-size: min(100%, 40rem);
  block-size: auto;
}
```

Developer tools expose the selected file through `currentSrc`:

```js
const image = document.querySelector(".article-image");
console.log(image.currentSrc);
```

![Inspecting a selected responsive image candidate](../../images/07_typography_and_media_17_01_responsive_image_devtools.png)

## The `<picture>` element

Use `<picture>` when selection involves **format** or **different compositions**, not merely a different resolution.

### Format alternatives

```html
<picture>
  <source
    type="image/avif"
    srcset="/images/harbor-800.avif 800w, /images/harbor-1600.avif 1600w"
    sizes="(min-width: 60rem) 50vw, 100vw"
  />
  <source
    type="image/webp"
    srcset="/images/harbor-800.webp 800w, /images/harbor-1600.webp 1600w"
    sizes="(min-width: 60rem) 50vw, 100vw"
  />
  <img
    src="/images/harbor-800.jpg"
    srcset="/images/harbor-800.jpg 800w, /images/harbor-1600.jpg 1600w"
    sizes="(min-width: 60rem) 50vw, 100vw"
    alt="Fishing boats returning to a harbor"
    width="1600"
    height="1067"
    loading="lazy"
    decoding="async"
  />
</picture>
```

The browser examines `<source>` elements in order and uses the first whose `type` and `media` are supported and match. It then chooses a candidate within that element's `srcset`. The nested `<img>` is mandatory: it owns the alternative text, loading behavior, intrinsic dimensions, and final rendered box.

Always keep a broadly usable `<img src>` fallback. A newer format is valuable only when its encoded result is smaller at equivalent visual quality; compare real files rather than assuming.

### Art direction

A wide desktop crop may make the subject too small on a phone. Supply a different composition:

```html
<picture>
  <source
    media="(max-width: 40rem)"
    srcset="/images/team-portrait-640.jpg 640w, /images/team-portrait-960.jpg 960w"
    sizes="100vw"
  />
  <img
    src="/images/team-wide-1200.jpg"
    srcset="/images/team-wide-1200.jpg 1200w, /images/team-wide-1800.jpg 1800w"
    sizes="(min-width: 70rem) 70rem, 100vw"
    alt="The product team gathered around a worktable"
    width="1800"
    height="900"
  />
</picture>
```

Every crop must preserve the meaning expressed by the one `alt` string. If the compositions communicate different information, they are not interchangeable responsive candidates.

## Styling `<picture>`

`<source>` contributes selection metadata and has no rendered box. Style the `<picture>` wrapper or its final `<img>`:

```css
.responsive-figure picture,
.responsive-figure img {
  display: block;
}

.responsive-figure img {
  inline-size: 100%;
  block-size: auto;
  border-radius: 0.75rem;
}
```

Do not put `alt`, `loading`, or dimensions on `<picture>`; those belong on `<img>`.

In JSX, use `srcSet` and `fetchPriority`, while `sizes`, `loading`, `width`, and `height` keep their names.

## Performance rules

- Include `width` and `height` so the browser reserves space.
- Keep same-content candidates at the same aspect ratio.
- Lazy-load only images below the first viewport.
- Use `fetchpriority="high"` for at most the likely critical image, not a gallery.
- Generate only useful breakpoints; ten nearly identical widths increase build and cache complexity.
- Do not mix `w` and `x` descriptors in one `srcset`.
- Test `currentSrc` at representative viewports and device-pixel ratios.

The complete selection algorithm is defined in the [HTML Standard](https://html.spec.whatwg.org/multipage/images.html).

## Practice: a responsive article figure

Assume the build produces three same-crop JPEG files at `640`, `1024`, and `1600` pixels wide. The article is full width on small screens and capped at `48rem`.

```html
<figure class="article-figure">
  <img
    src="/images/workbench-1024.jpg"
    srcset="
      /images/workbench-640.jpg 640w,
      /images/workbench-1024.jpg 1024w,
      /images/workbench-1600.jpg 1600w
    "
    sizes="(min-width: 48rem) 48rem, 100vw"
    alt="Hand tools arranged on a wooden workbench"
    width="1600"
    height="1067"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Choosing by slot width avoids sending the largest file to every screen.</figcaption>
</figure>
```

```css
.article-figure {
  inline-size: min(100%, 48rem);
  margin-inline: auto;
}

.article-figure img {
  display: block;
  inline-size: 100%;
  block-size: auto;
}
```

At each test width, compare the CSS-rendered size, `sizes` estimate, selected `currentSrc`, and transfer bytes. A responsive image is correct only when those four facts agree.
