# Variable Fragments

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/09-variable-fragments

One of the coolest things about CSS variables is that they're like lego blocks. We can use them as pieces or fragments.

Take a look at this example:

We can combine multiple variables to form a single property value. In this case, the end result is the declaration `border: 4px dashed goldenrod`. **As long as the final product is valid, we're golden(rod).**

This works because CSS variables are evaluated *when they're used*, not when they're defined.

Taking this a step further: CSS variables are *composable*:

The `--color-primary` variable is built up using the variables `--pink-hue` and `--intense`. This helps us keep our code DRY, and makes it possible to build rich structures that make it easy to tweak entire color themes!

## Exercises

### Color theme

In the playground below, we have a color theme set using CSS variables, but there's an awful lot of repetition.

Ideally, we should only have to reference each "hue" value (eg. `245deg`) once.

```html
<style>
  :root {
    --color-gray-100: hsl(270deg 20% 95%);
    --color-gray-300: hsl(270deg 10% 75%);
    --color-gray-500: hsl(270deg 5% 50%);
    --color-gray-700: hsl(270deg 10% 30%);
    --color-gray-900: hsl(270deg 15% 15%);
  
    --color-primary: hsl(245deg 90% 50%);
    --color-primary-light: hsl(245deg 90% 70%);
    --color-primary-dark: hsl(245deg 90% 30%);
    --color-primary-alpha-300: hsl(245deg 90% 50% / 0.3);
    --color-primary-alpha-500: hsl(245deg 90% 50% / 0.5);
    --color-primary-alpha-700: hsl(245deg 90% 50% / 0.7);
  
    --color-secondary: hsl(350deg 95% 50%);
    --color-secondary-light: hsl(350deg 95% 70%);
    --color-secondary-dark: hsl(350deg 95% 30%);
    --color-secondary-alpha-300: hsl(350deg 95% 50% / 0.3);
    --color-secondary-alpha-500: hsl(350deg 95% 50% / 0.5);
    --color-secondary-alpha-700: hsl(350deg 95% 50% / 0.7);
  }
</style>

<main>
<div class="row">
  <div class="demo-box bg-gray-100"></div>
  <div class="demo-box bg-gray-300"></div>
  <div class="demo-box bg-gray-500"></div>
  <div class="demo-box bg-gray-700"></div>
  <div class="demo-box bg-gray-900"></div>
</div>
<div class="row">
  <div class="row">
    <div class="demo-box bg-primary-light"></div>
    <div class="demo-box bg-primary"></div>
    <div class="demo-box bg-primary-dark"></div>
  </div>
  <div class="row with-bg">
    <div class="demo-box bg-primary"></div>
    <div class="demo-box bg-primary-alpha-700"></div>
    <div class="demo-box bg-primary-alpha-500"></div>
    <div class="demo-box bg-primary-alpha-300"></div>
  </div>
</div>
<div class="row">
  <div class="row">
    <div class="demo-box bg-secondary-light"></div>
    <div class="demo-box bg-secondary"></div>
    <div class="demo-box bg-secondary-dark"></div>
  </div>
  <div class="row with-bg">
    <div class="demo-box bg-secondary"></div>
    <div class="demo-box bg-secondary-alpha-700"></div>
    <div class="demo-box bg-secondary-alpha-500"></div>
    <div class="demo-box bg-secondary-alpha-300"></div>
  </div>
</div>
</main>
```

> Color shades
>
> In this example, I'm using a numbering scheme for different shades of the same color. This is a relatively common convention: colors go from `100` to `900`, with `100` being the lightest, `900` being the darkest.
>
> I like the numbering scheme because it gives us plenty of room for expansion. In the example above, I'm only using 3 tones for the red/blue, but I can easily add more shades as I need them. On this course platform, I have (and use!) 11 different grays.

**Solution:**

> Video skipped.

### Dark Mode

Let's use CSS variables to create a dark mode variant for this UI!

You can use the `prefers-color-scheme` media query to create an alternative set of colors. Your colors should use the same values for “hue” and “saturation”, but should change the “lightness” values to be dark-mode appropriate.

To test this, you can use [color mode emulation](https://devtoolstips.org/tips/en/emulate-color-schemes/) in the browser devtools to switch between light/dark mode. Your OS system setting may not work correctly because my playgrounds use iframes and iframes can be weird with stuff like this.

```html
<style>
  body {
    background: hsl(250deg 10% 90%);
    color: hsl(250deg 20% 20%);
  }

  a {
    color: hsl(250deg 100% 50%);
    text-decoration: none;
  }
</style>

<main>
  <h1>Artificial Plants</h1>
  <p>Artificial plants and flowers bring the vibrance of plants without the work. Shop many varieties and types:</p>
  <nav>
    <ul>
      <li>
        <a href="/large">Large plants</a>
      </li>
      <li>
        <a href="/bouq">Bouquets</a>
      </li>
      <li>
        <a href="/vines">Vines</a>
      </li>
    </ul>
  </nav>
</main>
```

**Solution:**

> Video skipped.

(I toggle the theme in the System Preferences in this video because I didn't know about emulation at the time.)
