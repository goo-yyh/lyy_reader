# Contoured Shadows

`box-shadow` follows an element's box. `filter: drop-shadow()` derives a shadow from the alpha channel of the element's rendered result. Transparent pixels do not cast a shadow, so the outline can follow an irregular PNG, SVG, text glyph, or group of descendants.

![A transparent 3D avatar with a shadow following its visible silhouette](../../images/10_little_big_details_10_01_3d_avatar_of_a_man.png)

```css
.avatar {
  filter: drop-shadow(
    0.25rem 0.5rem 0.7rem hsl(220deg 40% 10% / 0.4)
  );
}
```

The function accepts horizontal offset, vertical offset, optional blur radius, and color. Unlike `box-shadow`, it has no `inset` mode or spread radius.

## Shadow a composed shape

The filtered image includes an element's painted descendants. Applying one filter to their parent creates a single silhouette:

```html
<article class="card-cluster">
  <section class="card">First</section>
  <section class="card">Second</section>
  <span class="decoration" aria-hidden="true"></span>
</article>
```

```css
.card-cluster {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  filter: drop-shadow(
    0.25rem 0.5rem 1.5rem hsl(220deg 40% 10% / 0.28)
  );
}
```

This produces one shadow around the visible union of the cards and decoration. Putting a `box-shadow` on each card would produce separate shadows that overlap between siblings.

![Separate rectangular box shadows overlap between four boxes](../../images/10_little_big_details_10_02_4_white_boxes_using_box_shadow.png)

![One drop shadow follows the outside of the combined group](../../images/10_little_big_details_10_03_4_white_boxes_using_drop_shadow.png)

Choose the filter target deliberately:

- Filter the image when its transparent silhouette should cast the shadow.
- Filter a parent when several painted descendants should cast one combined shadow.
- Use `box-shadow` when the box itself should cast the shadow.

## When `box-shadow` is the better tool

`box-shadow` follows border radius, supports inset shadows and spread distance, and usually communicates elevation for ordinary rectangular surfaces more directly:

```css
.dialog {
  box-shadow:
    0 1rem 3rem hsl(220deg 40% 10% / 0.22),
    0 0 0 1px hsl(220deg 40% 10% / 0.08);
}
```

Multiple `drop-shadow()` functions can be chained, but each later filter processes the output of the earlier stage:

```css
.sticker {
  filter:
    drop-shadow(0 1px 1px hsl(0deg 0% 0% / 0.35))
    drop-shadow(0 8px 12px hsl(220deg 40% 10% / 0.22));
}
```

## Layout, clipping, and performance

A non-`none` filter creates a stacking context, which changes how descendant `z-index` values relate to outside content. An ancestor with clipping can also cut off the expanded shadow. Leave enough paint area and test inside every real overflow container.

Filters may require an extra compositing step. Large blur radii over large or animated regions can be expensive, especially during scrolling. Measure representative devices and prefer the simplest shadow that conveys the intended separation.

Visual output can differ slightly across rendering engines and color pipelines. Test important transparent assets in the supported browsers, but keep a semantic fallback: the interface must remain understandable if the shadow is absent.
