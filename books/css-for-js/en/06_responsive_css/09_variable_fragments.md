# Composing Custom-Property Fragments

A custom property can hold a complete value or only one fragment of a larger value. Substitution happens where `var()` is used, so the final declaration only needs to become valid after all fragments are inserted.

```css
.callout {
  --border-width: 0.25rem;
  --border-style: dashed;
  --border-color: goldenrod;

  border:
    var(--border-width)
    var(--border-style)
    var(--border-color);
}
```

Fragments are especially useful when several tokens share a channel:

```css
:root {
  --primary-hue: 245deg;
  --primary-chroma: 90%;

  --color-primary: hsl(
    var(--primary-hue) var(--primary-chroma) 50%
  );
  --color-primary-light: hsl(
    var(--primary-hue) var(--primary-chroma) 70%
  );
  --color-primary-dark: hsl(
    var(--primary-hue) var(--primary-chroma) 30%
  );
}
```

This reduces repetition, but it also couples every derived color to one model. Do not build an elaborate algebra when explicit design tokens would be clearer. Check contrast after every derived palette change; a mathematical relationship does not guarantee an accessible visual relationship.

## Exercise 1: A color scale

Define each hue once. Produce three lightness levels and three alpha levels for the primary and secondary colors.

### Solution

```css
:root {
  --gray-hue: 270deg;
  --primary-hue: 245deg;
  --secondary-hue: 350deg;

  --color-gray-100: hsl(var(--gray-hue) 20% 95%);
  --color-gray-300: hsl(var(--gray-hue) 10% 75%);
  --color-gray-500: hsl(var(--gray-hue) 5% 50%);
  --color-gray-700: hsl(var(--gray-hue) 10% 30%);
  --color-gray-900: hsl(var(--gray-hue) 15% 15%);

  --color-primary: hsl(var(--primary-hue) 90% 50%);
  --color-primary-light: hsl(var(--primary-hue) 90% 70%);
  --color-primary-dark: hsl(var(--primary-hue) 90% 30%);
  --color-primary-alpha-30: hsl(var(--primary-hue) 90% 50% / 0.3);
  --color-primary-alpha-50: hsl(var(--primary-hue) 90% 50% / 0.5);
  --color-primary-alpha-70: hsl(var(--primary-hue) 90% 50% / 0.7);

  --color-secondary: hsl(var(--secondary-hue) 95% 50%);
  --color-secondary-light: hsl(var(--secondary-hue) 95% 70%);
  --color-secondary-dark: hsl(var(--secondary-hue) 95% 30%);
  --color-secondary-alpha-30: hsl(var(--secondary-hue) 95% 50% / 0.3);
  --color-secondary-alpha-50: hsl(var(--secondary-hue) 95% 50% / 0.5);
  --color-secondary-alpha-70: hsl(var(--secondary-hue) 95% 50% / 0.7);
}
```

Numbered scales such as `100` through `900` leave room to add intermediate values. Names should describe the system consistently; alpha names such as `alpha-30` are clearer when they correspond directly to 30%.

## Exercise 2: Light and dark themes

Create semantic surface, text, and link tokens. Keep component rules unchanged while a preference query replaces only token values.

### Solution

```html
<main>
  <h1>Artificial Plants</h1>
  <p>Bring the vibrance of plants indoors without the maintenance.</p>
  <a href="/plants">Browse plants</a>
</main>
```

```css
:root {
  color-scheme: light dark;
  --surface: hsl(250deg 10% 92%);
  --text: hsl(250deg 20% 18%);
  --link: hsl(250deg 85% 42%);
}

body {
  background: var(--surface);
  color: var(--text);
}

a {
  color: var(--link);
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface: hsl(250deg 15% 12%);
    --text: hsl(250deg 15% 90%);
    --link: hsl(250deg 100% 78%);
  }
}
```

Use developer-tools rendering emulation to test both schemes, then test forced-colors mode separately. Dark mode is not just color inversion: verify contrast, focus rings, images, shadows, form controls, and the browser chrome exposed by `color-scheme`.
