# Responsive Typography

Responsive typography is not a rule that all text must shrink on phones and grow on desktops. It is the coordination of font size, line height, line length, spacing, hierarchy, and user-controlled scaling.

## Body text

Start body text at the user's preferred default:

```css
html {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}

body {
  font-size: 1rem;
}

.prose {
  max-inline-size: 65ch;
}
```

Do not assume that `1rem` is always 16 physical or CSS pixels. It resolves from the root font size, whose initial value reflects browser settings. The viewport declaration and device pixel mapping help browsers produce a sensible default, but viewing distance, display density, zoom, and personal needs still vary.

![A phone and desktop showing comparable article text at normal viewing distances](../../images/06_responsive_css_14_01_a_hand_holding_a_phone_open_to_the_washington_post_in_front_of_a_desktop_monitor_showing_the_same_page.jpg)

![Crops illustrating similar perceived body-text sizes across the two displays](../../images/06_responsive_css_14_02_cropped_snippets_from_the_last_photo_showing_how_the_text_from_both_sites_is_almost_identical_in_size.png)

Keep body text stable unless testing identifies a real need to change it. Limiting line length often improves a wide-screen article more than enlarging every paragraph.

## Supporting text

Captions and metadata can be smaller, but importance should not be encoded by illegibility:

```html
<figure>
  <img src="/images/cat.jpg" alt="A cat resting beside a window">
  <figcaption>Figure 1: Afternoon rest</figcaption>
</figure>
```

```css
figcaption {
  margin-block-start: 0.5rem;
  color: color-mix(in oklab, currentColor 70%, transparent);
  font-size: 0.875rem;
  line-height: 1.4;
}
```

Verify contrast and 200% text resizing. A narrow viewport is not evidence that labels should become smaller; wrapping is usually better than shrinking.

## Form controls

Explicitly inherit typography because many controls otherwise use user-agent font rules:

```css
button,
input,
select,
textarea {
  font: inherit;
}

input,
select,
textarea {
  font-size: 1rem;
}
```

Small form text is hard to read and can trigger automatic focus zoom in some mobile Safari configurations. Do not disable zoom to prevent that behavior. Use a readable input size, adequate target dimensions, visible labels, and enough space for the on-screen keyboard.

## Headings

Large display headings can become awkward on a narrow measure. A breakpoint works when the hierarchy has a small number of intentional states:

```css
h1 {
  max-inline-size: 18ch;
  font-size: 2rem;
  line-height: 1.05;
  text-wrap: balance;
}

@media (width >= 50em) {
  h1 {
    font-size: 3.5rem;
  }
}
```

A bounded fluid value is appropriate when the change should be gradual:

```css
h1 {
  font-size: clamp(2rem, 1.25rem + 3vw, 4rem);
}
```

Use a font's actual metrics when evaluating the result. Equal numeric sizes can look very different across typefaces, weights, scripts, and variable-font optical sizes.
