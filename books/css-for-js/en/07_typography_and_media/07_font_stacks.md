# Font Stacks

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/07-font-stacks

The `font-family` property is how we change the font for a given element (and its children, since the property is inheritable).

Curiously, it's usually given multiple comma-separated values:

```css
.title {
  font-family: 'Lato', Futura, Helvetica, Arial, sans-serif;
}
```

This acts as a sort of "preference list". We've given the browser a list of fonts we'd like to use, in priority order. Ideally, it'll pick the first one, but if it's not available, it can use the second, or the third, or the fourth.

The last font in the list should always be the "category" for the font, like `serif`, `sans-serif`, `monospace`, or `cursive`. This ensures that if none of the other options are available, the browser will use its default font for that category.

Fonts can be unavailable for two reasons:

- The font isn't installed on the user's device.
- The font is a web font, and it hasn't yet been downloaded.

While every operating system comes with dozens of fonts, there are only a small handful that are "universally" available. Fonts like:

- Arial
- Courier New
- Georgia
- Verdana
- Tahoma
- Times New Roman

The helpful website [CSS Font Stack](https://www.cssfontstack.com/) shows how common each font is between Windows and macOS. For example, *Calibri* is available on 83% of Windows devices, but only 39% of macOS ones. Even historically-standard fonts like Arial aren't available for 100% of users.

So the goal with a font stack is to provide a menu of fonts that the browser can pick from, making sure that every user sees an acceptable font and nobody sees the (usually quite ugly) default serif browser font.

> Consistent experiences across devices
>
> You might be wondering: don't we want *all* users to see the exact same font? Why would we specify a list of possible fonts? Won't that lead to inconsistent experiences?
>
> Indeed, fonts can be an important part of a brand identity. Airbnb commissioned their own font, [Cereal](https://www.itsnicethat.com/news/airbnb-cereal-typeface-font-dalton-maag-graphic-design-150518), and I imagine they want to make sure all users see it.
>
> Unfortunately, we don't really live in a world where we can guarantee that sort of thing. As we'll learn in the lessons ahead, optimizing for the best user experience can mean making some sacrifices with fonts.

## System font stack

A rising trend in recent years is to use the "system font stack". This is a stack of fonts that default to the nicest default option for each platform.

It looks like this:

```css
p {
  font-family:
    -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui,
    helvetica neue, helvetica, Ubuntu, roboto, noto, arial, sans-serif;
}
```

That's a lot of fonts!

Over the years, the default system font on macOS has changed. As I write this, macOS and iOS both use the ["San Francisco" font](https://developer.apple.com/fonts/). `-apple-system` and `BlinkMacSystemFont` are aliases for the current system font. `avenir next` and `avenir` are fonts from previous versions of macOS.

When a user running Windows 10 visits our app, the browser won't recognize the first 4 options, but it *will* recognize Segoe UI — as I write this, Segoe UI is the default system font in Windows 10.

The system font stack is nice because it automatically matches the conventions of the user's device, just like the radio buttons or select tags. And modern operating systems use well-designed fonts, so our application won't suffer cosmetically.

There are system font stacks for serif and monospace fonts as well. Find the full set at [systemfontstack.com](https://systemfontstack.com/).

Here's an example of the same page, rendered in Windows 10 and macOS Big Sur, using serif and sans-serif font stacks:

![](../../images/07_typography_and_media_07_01_pokemon_windows.png)

![](../../images/07_typography_and_media_07_02_pokemon_macos.png)

You can [view this live on your own machine](https://codepen.io/joshwcomeau/pen/XWMdrBv) to see how it looks with your system fonts.

> CSS Variables to the rescue!
>
> When it comes to working with the system font stack, CSS variables make life way nicer:
>
> ```css
> html {
>   --font-sans-serif:
>     -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui,
>     helvetica neue, helvetica, Ubuntu, roboto, noto, arial, sans-serif;
>   --font-serif:
>     Iowan Old Style, Apple Garamond, Baskerville, Times New Roman,
>     Droid Serif, Times, Source Serif Pro, serif, Apple Color Emoji,
>     Segoe UI Emoji, Segoe UI Symbol;
>
>   /* Set a global default */
>   font-family: var(--font-sans-serif);
> }
>
> /* Apply different fonts as needed */
> p {
>   font-family: var(--font-serif);
> }
> ```
