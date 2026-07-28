# Button

Source: https://courses.joshwcomeau.com/css-for-js/03-components/12-button

Our Breadcrumbs component has some tricky elements, but ultimately it isn't a very dynamic component. Let's look at something a bit more interactive: a *button component*.

![The figma specification for our Button component](../../images/04_modern_component_architecture_13_01_the_figma_specification_for_our_button_component.png)

## Composition

Before we start working on our `Button` component, we should talk about one more trick in the styled-components bag: **composition**.

If we need multiple variants of a component, we can choose one component to serve as the base for another. For example:

If you inspect that element in the devtools, you'll notice that it's applying *both* styles:

```html
<button class="iaGSPX coOzpk">Button</button>

<style>
  /* Base */
  .iaGSPX {
    font-size: 1.5rem;
  }

  /* PrimaryButton: */
  .coOzpk {
    background: #00f;
    color: #fff;
  }
</style>
```

(In the devtools, you should also see some additional classes that start with `sc-`. We can ignore those. They're added as labels, designed to be transformed by the [babel plugin](https://courses.joshwcomeau.com/css-for-js/03-components/04-setup) for improved debugging.)

This kind of composition is common in the CSS world, but styled-components handles a lot of the messier details for us, like ordering our class names so that conflicts are solved correctly.

## Mission brief

> Video skipped.

## Exercise

Here are the resources you'll need for this exercise:

- The starter files on CodeSandbox
- The design file on Figma
- My bonus lesson covering Figma

This component uses the “Roboto” font. This font is already included (you can find the Google Fonts snippet [in public/index.html](https://codesandbox.io/s/jwc-button-exercise-eqm7e?file=/public/index.html:276-339)), so you can use it like so:

```css
font-family: 'Roboto', sans-serif;
```

> A note on outlines and Firefox
>
> The Figma design includes custom “focus” styles, including a color-matched outline. Unfortunately, Firefox doesn't support tweaking the color of focus outlines.
>
> In my opinion, custom focus styles are a “nice-to-have”, and so it's not a big deal if they aren't available for everyone. The fallback experience of Firefox's default focus styles is perfectly sufficient.
>
> (If you're wondering *why* this doesn't work, given that the `outline-color` property is [supported in Firefox](https://caniuse.com/mdn-css_properties_outline-color), it's because interactive elements like buttons have special non-default outlines; we'll explore this distinction in [Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.03-focus-outlines).)

## Solution

> Video skipped.

You can access my final code on [CodeSandbox](https://codesandbox.io/s/jwc-button-exercise-solution-4dbpw?file=/src/Button.js).

**Correction:** I made a few small mistakes in this video, with incorrect vertical padding and a couple of forgotten properties 😅. I have updated my solution to include these fixes.
