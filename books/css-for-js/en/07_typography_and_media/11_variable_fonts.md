# Variable Fonts

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/11-variable-fonts

When using web fonts, each weight and style is its own file. If you want to have three weights (regular, medium, and bold) and two styles (regular and italic), you'd need **six** different font files. Having this many files is a recipe for invisible/unstyled text, as we saw in the last lesson.

Fortunately, a spiffy new technology has come to our rescue: **variable fonts**.

The idea with a variable font is that the font has parameters that can be tweaked to control the rendered output. The most obvious example is font weight:

Beep Boop

font-weight

This font is called [Recursive](https://www.recursive.design/). It's a delightful font.

With standard fonts, we need to pick 2 or maybe 3 weights. With variable fonts, there are *hundreds of valid values*.

Notice that the text isn't simply getting thicker—the font actually changes, as if it's being custom-designed for each value:

![](../../images/07_typography_and_media_11_01_recursive_thick.png)

![](../../images/07_typography_and_media_11_02_recursive_thin.png)

Font weight is an example of an "axis", essentially a variable that can slide within a specified range. There are 5 standardized axes, but font designers can add custom ones as well. This font, Recursive, defines 5 axes (2 standard and 3 custom):

Ghost Quench

font-weight

slant

mono

casual

cursive

on

off

Be sure to try that “casual” slider. It's *wild*.

Font designers are having fun and building amazing fonts. [Decovar](https://v-fonts.com/fonts/decovar), by David Berlow, provides a suite of different stems and skeletons. You can make some zany and illegible words with it:

> Browser support
>
> Good news! Variable fonts are [supported on all major browsers](https://caniuse.com/variable-fonts).
>
> Internet Explorer is, predictably, missing. We can always specify a non-variable fallback, though. Or, we can simply use a locally-installed alternative for IE users.

## Variable fonts on Google Fonts

Happily, Google Fonts recently added support for variable fonts! You can [view a full list of supported fonts](https://fonts.google.com/variablefonts), and [learn how to use them](https://developers.google.com/fonts/docs/css2) in their docs.

As I write this, their docs are unfortunately not *super* clear.

Here's how to correctly pull variable fonts from Google Fonts:

> Video skipped.

Here's the final snippet from the video:

```html
<link rel="preconnect" href="https://fonts.gstatic.com">
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap"
>
```

## Variable fonts from scratch

Here's an updated `@font-face` statement:

```css
@font-face {
  font-family: 'Recursive';
  src:
    url('/fonts/recursive-variable.woff2') format('woff2 supports variations'),
    url('/fonts/recursive-variable.woff2') format('woff2-variations');
  font-weight: 300 1000;
  font-display: fallback;
}
```

If we want to use "custom" variations like “casual”, we'll need to indicate that it's a special version of the `.woff2` format. This was initially done with `woff2-variations`, but was updated to be `woff2 supports variations`. During this transition period, we'll need to supply both.

Notice, too, that we specify *two numbers* for `font-weight`. This is the range of font weights that this variable font supports. We're specifying that this `@font-face` statement should apply for any font weight between 300 and 1000, inclusive.

### Using variable fonts

When it comes to font weight, things are nice and straightforward. We can use `font-weight`, same as we always have, except now we can pick any value within our range:

```css
.hello {
  font-weight: 777;
}
```

But how would we specify custom variations, like "cursive" or "casual"? The new `font-variation-settings` property can help:

```html
<style>
  .fun-heading {
    color: deeppink;
    font-variation-settings:
      "CRSV" 1,
      "CASL" 0.9;
  }
</style>

<h2>
  This is a serious heading
</h2>

<h2 class="fun-heading">
  This one, not so much!
</h2>
```

`font-variation-settings` accepts a comma-separated list of settings. Each setting tweaks an axis (written as a four-letter string in quotes), and a value (always a number).

We can also use this property to set “built-in” font properties, things like font-weight and font-style:

```css
/* This rule: */
.with-settings {
  font-variation-settings:
    "wght" 725,
    "wdth" 125,
    "slnt" -10;
}

/* …is equivalent to this rule: */
.without-settings {
  font-weight: 725;
  font-stretch: 125%;
  font-style: oblique -10deg;
}
```

That said, **I recommend using the standard properties.** `font-weight: 725` feels more readable to me than `font-variation-settings: "wght" 725`. It also seems as though some variable fonts don't implement `font-variation-settings` correctly; it's more hit-or-miss.

And so really, I view `font-variation-settings` as a way for us to customize *non-standard* font aspects, like the cursive/casual options we saw above.

Each font has its own axes and ranges, so you'll need to consult the documentation for each font to figure out what your options are. For Recursive, this information is available [on their homepage](https://www.recursive.design/):

![Screenshot of sliders showing the 5 axes that this font supports](../../images/07_typography_and_media_11_03_screenshot_of_sliders_showing_the_5_axes_that_this_font_supports.png)

## Exercises

### Site footer

In this lesson, we've seen some of the wild and creative things we can do with variable fonts. It's easy to get carried away with some of the more outlandish applications for variable fonts, but it's important to remember that they're *immensely practical* as well.

For this exercise, we're going to use variable fonts to update a website footer, from this:

![A dark site footer with white text](../../images/07_typography_and_media_11_04_a_dark_site_footer_with_white_text.png)

…to this:

![A dark site footer with tweaks to a lot of the font weights, colors, and styles](../../images/07_typography_and_media_11_05_a_dark_site_footer_with_tweaks_to_a_lot_of_the_font_weights_colors_and_styles.png)

Because we're using a variable font, we're able to use many different font weights and styles without needing to download a separate font file for each one.

You can find the design on Figma:

- https://www.figma.com/file/KbQfipRhstSKwc0EUbnJ71/Variable-Fonts-Exercise

This exercise exists as its own repository. More instructions are available in the README.md:

- https://github.com/css-for-js/variable-fonts-exercise

**Solution:**

> Video skipped.

[View the solution](https://github.com/css-for-js/variable-fonts-exercise/compare/solution) on Github.

> A small correction
>
> In the video, you may have noticed that I applied my global CSS using the wildcard selector (`*`):
>
> ```css
> * {
>   --color-gray-100: hsl(270deg 25% 96%);
>   --color-gray-300: hsl(270deg 17% 84%);
>   --color-gray-500: hsl(270deg 17% 72%);
>
>   font-family: 'Raleway', sans-serif;
> }
> ```
>
> This has been changed. In the updated version of the exercise, I instead apply the CSS variables to the root `html` tag:
>
> ```css
> html {
>   --color-gray-100: hsl(270deg 25% 96%);
>   --color-gray-300: hsl(270deg 17% 84%);
>   --color-gray-500: hsl(270deg 17% 72%);
> }
> ```
>
> **Ultimately, both of these approaches work, but there's a subtle difference.** It's slightly better to place our global CSS variables on the root `html` tag.
>
> If you're curious, we'll dig into the difference here:
>

>
> The reason is **inheritance.**
>
> Suppose I have this setup:
>
> ```html
> <style>
>   * {
>     --color-primary: black;
>   }
>   aside {
>     --color-primary: red;
>   }
>   strong {
>     color: var(--color-primary);
>   }
> </style>
>
> <aside>
>   <strong>Warning:</strong> alien invasion imminent.
> </aside>
> ```
>
> **What color do you think that “Warning” text is?**
>
> Well, let's think about it: the default value for `--color-primary` is black, but we've *overwritten* that value on the `aside` selector. For the `<aside>` element, `--color-primary` will be red.
>
> The `<strong>` tag is within the `<aside>`, and so it'll inherit that red color for `--color-primary`, right?
>
> **Afraid not.** The color will be black.
>
> The wildcard selector (`*`) can be thought of as a stand-in for every possible valid selector. And so, it's as if we had done this:
>
> ```css
> div, span, aside, strong, em /* And so on, for all valid selectors */ {
>   --color-primary: black;
> }
> aside {
>   --color-primary: red;
> }
> ```
>
> The value for `--color-primary` will only be inherited by children when that child doesn't specify its own value. And when we use the wildcard selector, we specify a value on *every tag*. The `strong` element gets its own `--color-primary: black`, and so it won't inherit the `red` from its parent `aside`.
>
> We don't even have to talk about specificity; the lowest-specificity selector will always win over inheritance.
>
> When we use the `html` selector instead, it's like a beautiful waterfall. We apply this property right at the top, and it flows down through all the layers of our tree. When our `aside` sets `--color-primary`, it establishes a new value for this chunk of the DOM tree, affecting all descendants:
>
> ```html
> <style>
>   html {
>     --color-primary: black;
>   }
>   aside {
>     --color-primary: red;
>   }
>   strong {
>     color: var(--color-primary);
>   }
> </style>
>
> <aside>
>   <strong>Warning:</strong>
>   alien invasion imminent.
> </aside>
> ```
>
> **In general, this is what we want.** It allows us to change a CSS variable for a chunk of the DOM tree, without having to micro-manage each and every descendant. And so, while it doesn't make a *huge* difference, this is seen as the better practice.
>
> One more quick note: we can use `html` and `:root` interchangeably. It makes no difference.
>
> `:root` refers to the top-level element in the DOM. In a properly-formed HTML document, this is always the `<html>` tag. And so `:root` is essentially an alias for `html`. I prefer to use `html` because it feels like a pointless abstraction to me, but ultimately it's all the same thing.
