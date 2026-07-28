# Text Wrapping and Overflow

Text normally wraps at **soft wrap opportunities** determined by Unicode, the language, and CSS. Spaces create common opportunities in English, while other writing systems have different rules. A line only breaks when its contents no longer fit.

```html
<p>
  The annual plan costs <span class="nowrap">$10 USD</span> per month.
</p>
```

```css
.nowrap {
  white-space: nowrap;
}
```

Use a non-breaking group only when the pieces genuinely belong together. `&nbsp;` can join a small phrase, but CSS is clearer for reusable components and must not be used to create indentation.

## Long words and identifiers

URLs, hashes, filenames, and user-generated identifiers may have no useful wrap opportunity. Let normal prose wrap naturally, then add emergency breaks:

```css
.prose {
  overflow-wrap: anywhere;
}
```

`overflow-wrap: anywhere` permits a break inside an otherwise unbreakable sequence when needed. Those extra opportunities also participate in the element's min-content size, so the element can shrink inside Grid or Flexbox.

The older value `break-word` creates similar visible breaks, but its emergency opportunities do not affect min-content sizing. This distinction matters in narrow layout tracks:

```css
.legacy-behavior {
  overflow-wrap: break-word;
}

.flex-child {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
```

`word-break: break-all` is more aggressive and can split ordinary words even when a better line break exists. Reserve it for data-like strings, not paragraphs. `word-break: keep-all` can prevent breaks within CJK text; use it only when the language and design require that behavior.

These rules are defined in [CSS Text](https://www.w3.org/TR/css-text-4/).

## Hyphenation

Automatic hyphenation inserts a visual hyphen at a language-appropriate boundary. The inserted mark is not part of copied text:

```html
<html lang="en">
  <body>
    <p class="article-copy">
      Antidisestablishmentarianism is deliberately long.
    </p>
  </body>
</html>
```

```css
.article-copy {
  hyphens: auto;
  overflow-wrap: anywhere;
}
```

The language declaration is essential because dictionaries and hyphenation rules differ. Results can still vary by browser and installed language data, so `overflow-wrap` remains a useful safety net.

For an intentional break opportunity, insert a soft hyphen as `&shy;`. It is usually invisible and appears only when the word breaks. Do not manually insert visible `-` characters into ordinary prose; they become part of copying and searching.

## Balanced headings and comfortable paragraphs

Short headings often look better when their lines are balanced. Longer prose benefits from minimizing awkward final lines without constantly rebalancing the entire paragraph:

```css
h1,
h2 {
  text-wrap: balance;
}

p {
  text-wrap: pretty;
}
```

These values are presentation enhancements. Keep the layout readable when a browser falls back to normal wrapping, and avoid `balance` on long blocks because balancing has a finite search range and can produce unnecessary work.

## Single-line ellipsis

An ellipsis needs four conditions:

1. the box has a constrained inline size;
2. wrapping is disabled;
3. overflowing content is clipped;
4. `text-overflow: ellipsis` is requested.

```css
.one-line {
  max-inline-size: 18rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

Inside Flexbox or Grid, the item may refuse to become narrower than its content. Reset its automatic minimum:

```css
.row {
  display: flex;
  gap: 0.75rem;
}

.row__label {
  min-inline-size: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

`text-overflow` changes painting, not the DOM string. The concealed text still exists, but sighted keyboard, touch, and magnification users need a reliable way to reveal it. Do not rely only on the `title` attribute. Let the text wrap on focus, provide an explicit expand control, or place the full value in a nearby details view.

## Multi-line clamping

The established cross-browser pattern uses the prefixed compatibility syntax:

```css
.three-lines {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```

The standardized `line-clamp` shorthand is defined in [CSS Overflow](https://www.w3.org/TR/css-overflow-4/#propdef-line-clamp), but the prefixed form remains the practical baseline while implementations converge. It can be progressively upgraded:

```css
@supports (line-clamp: 3) {
  .three-lines {
    display: block;
    line-clamp: 3;
  }
}
```

A clamped flex item should not be stretched to an artificial height:

```css
.flex-card {
  display: flex;
}

.flex-card__summary {
  align-self: flex-start;
  min-block-size: 0;
}
```

Clamping is suitable for previews, not for instructions, errors, legal text, or data required to make a decision.

## Practice: resilient article cards

Create a card whose title stays on one line and whose excerpt uses at most three lines. The card must be allowed to shrink inside a grid, and the complete text must remain available through a native disclosure.

```html
<article class="card">
  <h2 class="card__title">
    A deliberately long title that may not fit in a narrow card
  </h2>

  <p class="card__excerpt">
    Good truncation preserves the layout without pretending that hidden
    information has disappeared. A reader must still have a clear route to the
    complete content.
  </p>

  <details>
    <summary>Read the complete excerpt</summary>
    <p>
      Good truncation preserves the layout without pretending that hidden
      information has disappeared. A reader must still have a clear route to
      the complete content.
    </p>
  </details>
</article>
```

```css
.card {
  min-inline-size: 0;
  max-inline-size: 22rem;
  padding: 1rem;
  border: 1px solid;
  border-radius: 0.75rem;
}

.card__title {
  overflow: hidden;
  text-overflow: ellipsis;
  text-wrap: nowrap;
}

.card__excerpt {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```
