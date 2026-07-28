# Constraining Values with `min()`, `max()`, and `clamp()`

A percentage width alone often fails at both extremes:

```css
.article {
  inline-size: 65%;
  margin-inline: auto;
}
```

![A percentage-based article becoming too wide to read comfortably](../../images/06_responsive_css_12_01_clamping_values_65_percent_wide.png)

![The same percentage-based article becoming too narrow on a phone](../../images/06_responsive_css_12_02_clamping_values_65_percent_thin.png)

Comparison functions express constraints inside a value:

- `min(a, b)` chooses the smaller result.
- `max(a, b)` chooses the larger result.
- `clamp(minimum, preferred, maximum)` bounds the preferred result.

```css
.article {
  inline-size: min(100% - 2rem, 70ch);
  margin-inline: auto;
}

.card {
  padding: clamp(1rem, 3vw, 2rem);
}
```

The first rule means “leave at least one rem of space on each side, but stop growing at a readable line length.” It avoids a hard `min-width` that could force a narrow viewport to overflow:

![A fixed-width column plus page padding overflowing its viewport](../../images/06_responsive_css_12_03_a_screenshot_showing_how_a_500px_column_with_8px_of_padding_on_each_side_overflows_a_500px_viewport.png)

`box-sizing: border-box` is still important when padding and borders must fit inside a declared size.

## Understanding `clamp()`

```css
.panel {
  inline-size: clamp(20rem, 65%, 50rem);
  max-inline-size: 100%;
}
```

The preferred value is used while it lies between the bounds. Below it, the minimum wins; above it, the maximum wins. If the declared minimum is greater than the maximum, `clamp()` favors the minimum, so keep the bounds logically ordered.

The separate `max-inline-size: 100%` adds a containing-block safety constraint. Without it, the `20rem` lower bound can still overflow a container narrower than `20rem`.

Because these are value functions, they work anywhere the resulting type is accepted:

```css
.badge {
  border-width: clamp(0.125rem, 0.5vw, 0.375rem);
  border-radius: min(1rem, 10%);
}
```

For text, use relative minimum and maximum values and leave enough range for zoom:

```css
h1 {
  font-size: clamp(2rem, 1.4rem + 3vw, 4.5rem);
}
```

A viewport term alone does not scale exactly like text under every zoom mode. Verify that text can reach at least 200%, does not clip, and does not overlap at narrow widths.

## Exercise: A resilient hero

The hero should occupy about 80% of the small viewport height, stop requesting extra empty space at `31.25rem`, and grow when enlarged or additional content needs more room.

![A hero with text over a large space image](../../images/06_responsive_css_12_04_an_example_of_a_hero_with_some_text_over_a_large_space_photo.png)

Avoid a fixed `height`, which can let enlarged content collide with the following section:

![Enlarged hero text overflowing into subsequent content](../../images/06_responsive_css_12_05_a_version_of_the_exercise_with_very_large_text_overflowing_and_making_a_big_mess.png)

Also cap the requested empty space on tall screens:

![A very tall screen leaving excessive empty space around a heading](../../images/06_responsive_css_12_06_a_large_desktop_screen_with_a_bunch_of_dead_space_around_the_heading.png)

### Solution

```html
<header class="hero">
  <div>
    <h1>Words and Things</h1>
    <p>A collection of letters and symbols.</p>
  </div>
</header>

<main>
  <p>The article continues after the hero.</p>
</main>
```

```css
.hero {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  min-block-size: min(80svh, 31.25rem);
  padding: clamp(2rem, 8vmin, 6rem) 1rem;
  background:
    linear-gradient(rgb(0 0 0 / 0.4), rgb(0 0 0 / 0.4)),
    url("/images/space.jpg") center / cover;
  color: white;
  text-align: center;
}

.hero > div {
  max-inline-size: 60ch;
}
```

`min-block-size` creates the desired spacious minimum without imposing a ceiling on content. `min(80svh, 31.25rem)` chooses the smaller requested minimum, so the hero does not become mostly dead space on a tall display. If the content needs more height, normal flow wins.

See [MDN's `clamp()` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp) for the exact comparison model and text-sizing accessibility note.
