# CSS Custom Properties

Custom properties store values in the CSS cascade. Their names begin with two hyphens:

```css
main {
  --accent: tomato;
  --space: 1rem;
}

a {
  color: var(--accent);
  padding: var(--space);
}
```

An unregistered custom property has no visual effect by itself and accepts almost any token sequence. It becomes useful when `var()` substitutes that sequence into another property's value.

## Scope, cascade, and inheritance

Custom properties are ordinary element properties. They participate in the cascade and inherit by default. A value declared on `main` is available to `main` and its descendants, but not to ancestors or unrelated branches.

![Developer tools showing inherited built-in and custom properties](../../images/06_responsive_css_08_01_a_screenshot_showing_the_two_properties_inherited_from_main_on_the_anchor_tag.png)

```html
<main style="--accent: tomato">
  <a href="/">This link can use --accent</a>
</main>

<footer>
  This branch cannot use --accent
</footer>
```

Declaring tokens on `:root` makes them broadly available only because nearly every rendered element descends from the root:

```css
:root {
  --color-text: #242424;
  --color-surface: #fff;
}

.danger-zone {
  --color-text: #8a0018;
}
```

The local override is a feature. Components can expose a small custom-property API without knowing who supplies the values.

## Fallbacks and invalid values

Everything after the first comma in `var()` is the fallback:

```css
.button {
  padding: var(--button-padding, 0.75rem 1rem);
  color: var(--button-color, var(--accent, rebeccapurple));
}
```

The fallback is used when the referenced custom property has no usable value. It is not a compatibility fallback for browsers that do not support custom properties.

Be careful with values that become invalid only after substitution:

```css
.example {
  --tone: 20px;
  color: blue;
  color: var(--tone);
}
```

The browser cannot use `20px` as a color. The later declaration becomes invalid at computed-value time; it does not reveal the earlier `color: blue` declaration. The property falls back according to its normal initial or inherited behavior.

## Registering a property

`@property` gives a custom property a type, initial value, and inheritance policy:

```css
@property --text-color {
  syntax: "<color>";
  inherits: false;
  initial-value: black;
}

.notice {
  --text-color: deeppink;
  color: var(--text-color);
}
```

![A registered non-inheriting property producing pink parent text and black child text](../../images/06_responsive_css_08_02_the_two_text_lines_from_the_above_snippet_the_first_line_is_pink_the_second_is_black.png)

Registration also enables well-defined interpolation for animatable types. Choose `inherits: false` only when descendants should not receive the value.

## Runtime values

Unlike preprocessor variables, custom properties remain in the browser and can change through the cascade, media queries, attributes, or JavaScript:

```html
<button class="zoom-button">Increase text</button>

<script>
  const button = document.querySelector('.zoom-button');
  let size = 1;

  button.addEventListener('click', () => {
    size += 0.125;
    button.style.setProperty('--button-font-size', `${size}rem`);
  });
</script>
```

```css
.zoom-button {
  font-size: var(--button-font-size, 1rem);
}
```

Use inline custom properties as data at the boundary between application logic and styles; keep the actual presentation in CSS.

## Responsive design tokens

A media query can change a custom property once and let many declarations consume it:

```css
:root {
  --control-size: 2.75rem;
  --page-space: 1rem;
}

@media (pointer: coarse) {
  :root {
    --control-size: 3rem;
  }
}

@media (width >= 45em) {
  :root {
    --page-space: 2rem;
  }
}

button,
input {
  min-block-size: var(--control-size);
}

main {
  padding: var(--page-space);
}
```

`var()` can be used in property values, not in selectors, property names, or media/container query conditions.

## Exercise: Stacked cards

Use one `--space` value for the container's `padding` and `gap`, and for every card's `padding` and `border-radius`. Change only the custom property at the breakpoints.

### Solution

```html
<main class="card-stack">
  <article>Card 1</article>
  <article>Card 2</article>
  <article>Card 3</article>
</main>
```

```css
.card-stack {
  --space: 0.5rem;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space);
  padding: var(--space);
}

.card-stack article {
  width: min(100%, 36rem);
  padding: var(--space);
  border-radius: var(--space);
}

@media (width >= 22em) {
  .card-stack {
    --space: 1rem;
  }
}

@media (width >= 32em) {
  .card-stack {
    --space: 2rem;
  }
}
```

For exact inheritance and fallback behavior, see [MDN's custom-property guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties).
