# Feature Queries with `@supports`

`@supports` conditionally applies a group of rules when the browser accepts a CSS declaration or selector syntax:

```css
.gallery {
  display: flex;
  flex-wrap: wrap;
}

@supports (display: grid) {
  .gallery {
    display: grid;
    grid-template-columns:
      repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  }
}
```

The fallback must work on its own. The feature query then enhances the whole related rule set, including properties shared by both implementations.

For a single value, normal CSS error handling is often enough:

```css
.badge {
  background: hsl(15deg 90% 45%);
  background: oklch(65% 0.22 35);
}
```

An older browser ignores the value it cannot parse and keeps the earlier declaration. Use `@supports` when support changes several declarations or the fallback needs explicit cleanup:

```css
.card-shell {
  /* Usable fallback layout */
}

@supports (container-type: inline-size) {
  .card-shell {
    container-type: inline-size;
  }

  @container (inline-size >= 30rem) {
    .card {
      grid-template-columns: 10rem minmax(0, 1fr);
    }
  }
}
```

## Conditions

Combine declaration tests with `and`, `or`, and `not`:

```css
@supports (text-wrap: balance) and (font-size: 1cqi) {
  .card-title {
    text-wrap: balance;
  }
}

@supports not (aspect-ratio: 1) {
  .thumbnail::before {
    content: "";
    display: block;
    padding-block-start: 100%;
  }
}
```

Test selector syntax with `selector()`:

```css
@supports selector(.field:has(input:invalid)) {
  .field:has(input:invalid) {
    border-color: red;
  }
}
```

## What a feature query proves

A positive result means the browser recognizes the tested syntax and claims to support it. It does not prove that:

- the implementation is bug-free;
- every related subfeature is supported;
- the feature is appropriate for the current input method or user;
- the final design is accessible.

Test the exact property/value or selector combination that the enhanced rules require. Do not use a loosely related proxy such as `@supports (display: grid)` to infer container-query support.

JavaScript can run the same declaration test through `CSS.supports()`, but presentation fallbacks usually belong in CSS. See [MDN's feature-query guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Conditional_rules/Using_feature_queries) for the complete grammar.
