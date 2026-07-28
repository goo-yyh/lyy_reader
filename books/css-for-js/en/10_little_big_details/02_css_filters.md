# CSS Filters

The `filter` property applies one or more graphical operations to an element after it and its descendants have been rendered. Common functions include `blur()`, `brightness()`, `contrast()`, `grayscale()`, `hue-rotate()`, `opacity()`, `saturate()`, `sepia()`, and `drop-shadow()`.

```css
.thumbnail {
  filter: saturate(1.15) contrast(1.05);
}
```

Functions are evaluated from left to right, so order can change the result:

```css
.first {
  filter: brightness(1.4) contrast(0.8);
}

.second {
  filter: contrast(0.8) brightness(1.4);
}
```

The computed value is `none` when no filter is required. To animate between filtered and unfiltered states reliably, declare compatible functions at both ends instead of adding or removing unrelated functions:

```css
.card {
  filter: brightness(1) saturate(1);
  transition: filter 180ms ease-out;
}

.card:hover {
  filter: brightness(1.08) saturate(1.15);
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;
  }
}
```

Filters affect the element as a composited visual result; they do not change layout geometry or the underlying content. A blurred secret is still present in the DOM, and a transparent-looking control remains interactive unless its behavior is changed separately.

Large blur radii and filters covering much of the viewport can be expensive to repaint. Test real content on representative devices, keep the filtered area small, and avoid assuming that compositor acceleration makes every filter inexpensive.

`filter` differs from `backdrop-filter`: `filter` transforms the element and its descendants, while `backdrop-filter` transforms pixels visible behind the element.
