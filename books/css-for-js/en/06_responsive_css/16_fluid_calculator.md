# Fluid Calculator

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/16-fluid-calculator

So we've seen how the `vw` unit lets us scale the font size with the viewport width… but what if we want to change the *rate of change*?

To show you what I mean, try resizing the playground below. Both headings use fluid typography, but they change at very different rates:

The trick is that we can *play with the ratio* between viewport and relative units.

I explain this technique in this video:

> Video skipped.

Here's the tool from the video:

Minimum Size

2

rem

Maximum Size

3

rem

Fluid font size

2

vw

Relative mixin

1

rem

Root font size?

16

px

Displayed as?

px

rem

```css
.wrapper {
  font-size: clamp(
    2rem,
    2vw + 1rem,
    3rem
  );
}
```

> A correction about accessibility
>
> In the video above, I warn never to pick a “Relative mixin” value between -1 and 1, but this turns out to not be necessary *as long as you specify a reasonable minimum value*.
>
> Consider this declaration:
>
> ```css
> .problematic {
>   font-size: calc(10vw - 2rem);
> }
> ```
>
> By default, each `rem` is equal to 16px, and so if we do the math on a viewport which is 1000px wide, the font-size will be 68px (`100px - 16px * 2`).
>
> But suppose the user has poor vision, and so they crank up their default font size in the browser settings. Now, each `rem` is equal to 48px instead of 16px. Because we’re *subtracting* the `rem` value, the calculation is now `100px - 48px * 2`, which means our text will be a microscopic `4px` tall! Paradoxically, subtracting rems means that the text gets *smaller* as the user bumps up their default font size. 😬
>
> With `clamp`, however, we can specify a minimum font size. If we specify that minimum value in `rem`s, and don’t pick an absurdly small value, the user will still be able to scale it up as much as they want. Just make sure the specified minimum value is at least `1rem`, or whatever value you’re using for paragraphs. That way, this text will always be at least as large as the main body text, regardless of the user’s font scaling.
