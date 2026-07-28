# The flex Shorthand

The `flex` property sets three longhands in this order:

```css
.item {
  flex: <flex-grow> <flex-shrink> <flex-basis>;
}
```

Using the shorthand is valuable because every declaration specifies or resets the complete flexibility policy.

## Common forms

| Declaration | Expansion | Behavior |
| --- | --- | --- |
| `flex: initial` | `0 1 auto` | Use the auto base, allow shrinkage, do not grow |
| `flex: auto` | `1 1 auto` | Use the auto base, then grow or shrink |
| `flex: none` | `0 0 auto` | Use the auto base and remain inflexible |
| `flex: 2 1 12rem` | `2 1 12rem` | Start at `12rem`, then grow twice as fast as a factor-1 sibling and shrink with factor 1 |

A single positive number is special:

```css
.item {
  flex: 1;
}
```

Browsers expand it to `flex: 1 1 0%`. The specification describes a zero basis without the percentage, but implementations use `0%`. The difference can matter in a column whose container has an indefinite height, because an indefinite percentage basis falls back to content sizing.

When that distinction matters, write all three values explicitly.

The [MDN `flex` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex) documents the shorthand grammar and expansions.

## Zero basis versus auto basis

`flex: 1 1 0` asks the algorithm to begin each item at zero before distributing free space. If sibling constraints do not intervene, equal grow factors produce equal final main sizes.

`flex: 1 1 auto` begins with each item's relevant `width`, `height`, or content size. Equal grow factors then add equal shares of positive free space to potentially unequal bases, so the final items can remain unequal.

This distinction is more important than the grow factor alone.

![Comparison of Flexbox distributions with content and zero bases](../../images/05_flexbox_05_01_flex_distributions.jpg)

Default automatic minimum sizes still apply. Long content can prevent equal `flex: 1` columns from becoming equal until the items opt into a smaller minimum with `min-width: 0` or `min-height: 0`.

## Exercise: Cat newspaper

Build three equal columns that fill the row and allow their images and text to shrink without forcing overflow.

![A three-column newspaper for cats](../../images/05_flexbox_05_02_cat_newspaper.png)

```html
<main class="newspaper">
  <article>
    <img src="/images/cat-1.jpg" alt="A tabby cat" />
    <h2>Study: Catnip is good</h2>
    <p>The latest research is excellent news for cats.</p>
  </article>
  <article>
    <img src="/images/cat-2.jpg" alt="A cat near a window" />
    <h2>My journey from the city</h2>
    <p>Rural life offers a remarkable supply of mice.</p>
  </article>
  <article>
    <img src="/images/cat-3.jpg" alt="A cat beside a shelf" />
    <h2>Their trinkets deserve to fall</h2>
    <p>A practical guide to getting a human's attention.</p>
  </article>
</main>
```

```css
* {
  box-sizing: border-box;
}

.newspaper {
  display: flex;
  gap: 1rem;
}

.newspaper article {
  flex: 1 1 0;
  min-width: 0;
}

.newspaper img {
  display: block;
  width: 100%;
  height: auto;
}
```

The zero basis makes all available main-axis space distributable; `min-width: 0` permits the article to shrink below its automatic content minimum. Responsive images follow the resulting column width.

Three columns eventually become too narrow to read. Add a deliberate small-screen policy instead of ignoring the overflow:

```css
@media (max-width: 36rem) {
  .newspaper {
    flex-direction: column;
  }
}
```

Equal columns are not the same as equal-height content. Flex items in one line stretch to the line's cross size by default, but images and internal sections still need their own sizing rules if their visual regions must match.
