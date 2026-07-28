# Readable Text Styling

Typography is layout. Font metrics determine line boxes, line length controls eye movement, and alignment changes how readers find the start of the next line.

## Control the measure

Very wide prose is tiring to scan:

![An article with excessively wide lines](../../images/07_typography_and_media_06_01_screenshot_of_a_wikipedia_article_about_orange_shirt_day_a_canadian_event_raising_awareness_about_the_indian_residential_school_system_the_text_is_very_wide_since_it_was_taken_on_a_large_screen.png)

Use a maximum measure while allowing the column to shrink:

```css
.prose {
  inline-size: min(100%, 68ch);
  margin-inline: auto;
  padding-inline: 1rem;
}
```

`1ch` is based on the advance width of the `0` glyph in the current font. It is a useful approximation, not a literal character count: proportional letters have different widths, and the result changes with the font.

Start around `60ch` to `70ch` for long Latin-script prose, then test the actual language, font, size, and reading context. CJK text and compact interface labels need their own judgment rather than an English character-count rule.

## Size and line height

Use a unitless line height so descendants inherit a ratio rather than a fixed length:

```css
html {
  font-size: 100%;
}

body {
  line-height: 1.55;
}

h1 {
  font-size: clamp(2rem, 1.25rem + 3vw, 4rem);
  line-height: 1.05;
  text-wrap: balance;
}
```

Body text generally needs more leading than a large heading. Avoid fixed-height text containers: zoom, translated copy, fallback fonts, and user font settings can all add lines.

`rem` keeps component sizing connected to the root text size. `clamp()` can make display type responsive, but its minimum and maximum still need to remain readable.

## Text alignment is not box alignment

`text-align` positions inline content inside each line box. Flexbox and Grid alignment position boxes inside a layout container.

```html
<section class="text-centered">
  <p>A paragraph whose individual lines are centered.</p>
</section>

<section class="box-centered">
  <p>A start-aligned paragraph whose box is centered.</p>
</section>
```

```css
.text-centered {
  text-align: center;
}

.box-centered {
  display: grid;
  justify-items: center;
}

.box-centered p {
  max-inline-size: 35ch;
  text-align: start;
}
```

Adding borders makes the difference visible:

![Text alignment compared with box alignment](../../images/07_typography_and_media_06_02_the_code_playground_result_from_above_with_a_pink_border_around_each_paragraph.png)

Prefer `text-align: start` and `end` to physical `left` and `right` when the interface can use right-to-left or vertical writing modes. Centered prose is harder to scan because every line starts at a different position; reserve it for short headings, labels, or brief invitations.

## Preserve hierarchy without over-formatting

A dependable prose rhythm can be small:

```css
.prose {
  color: hsl(220deg 15% 18%);
  font-size: 1rem;
  line-height: 1.65;
}

.prose :is(h2, h3) {
  margin-block: 2em 0.6em;
  line-height: 1.2;
  text-wrap: balance;
}

.prose p,
.prose ul,
.prose ol,
.prose blockquote {
  margin-block: 0 1em;
}

.prose :where(a) {
  color: hsl(220deg 75% 40%);
  text-decoration-thickness: 0.1em;
  text-underline-offset: 0.16em;
}
```

Color must not be the only way to identify links. Underlines provide a shape cue, and `currentColor`-based decoration continues to work in high-contrast themes.

## Practice: a robust reading panel

The panel should remain readable from `320px` to a wide desktop, center the article box without centering its prose, and let the title scale within limits.

```html
<main class="reading-panel">
  <article>
    <h1>Small decisions make durable interfaces</h1>
    <p>
      A readable measure, an honest line height, and predictable alignment do
      more for comprehension than decorative complexity.
    </p>
    <p>
      Resize the viewport and increase browser text size. No sentence should be
      clipped, and the reading column should never become uncomfortably wide.
    </p>
  </article>
</main>
```

```css
.reading-panel {
  padding: clamp(1rem, 5vw, 4rem);
  background: hsl(210deg 30% 96%);
}

.reading-panel article {
  inline-size: min(100%, 65ch);
  margin-inline: auto;
  font-size: clamp(1rem, 0.94rem + 0.25vw, 1.125rem);
  line-height: 1.65;
  text-align: start;
}

.reading-panel h1 {
  max-inline-size: 18ch;
  font-size: clamp(2rem, 1.4rem + 3vw, 3.75rem);
  line-height: 1.05;
  text-wrap: balance;
}
```
