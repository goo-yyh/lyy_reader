# Fluid Typography

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/15-fluid-typography

The idea with fluid typography is that instead of creating discrete font sizes at specific breakpoints, our typography smoothly scales with the viewport.

This is done with the `vw` unit:

Try resizing the *Result* pane to see how the heading's font size behaves.

This is a neat trick, but there are two problems with it.

The first is that it gets a bit ridiculous on very-large or very-small screens. On an iPhone SE, for example, the heading is almost as small as the body text:

![A screenshot of the playground above, on a very small screen](../../images/06_responsive_css_15_01_a_screenshot_of_the_playground_above_on_a_very_small_screen.png)

We can solve this problem by using our new friend `clamp`, to set bounds on how big or small the font can grow:

`clamp` lets us set a hard boundary. In this case, our text is guaranteed to always be between 1.5rem and 3rem, no matter what size the viewport is.

> Safari quirk
>
> Safari supports the `vw` unit, and it supports `clamp`, but when they're used together, Safari behaves a little strangely.
>
> Specifically, it only calculates the value *when the element first appears*. It won't recalculate the font size when the window is resized.
>
> This peculiar rendering behaviour can be fixed with the following declaration:
>
> ```css
> h1 {
>   font-size: clamp(1.5rem, 6vw, 3rem);
>   min-height: 0vh;
> }
> ```
>

>
> **Why does this work?** I'm not 100% sure, but I believe it has to do with the fact that this declaration forces the browser to recalculate the "values" for the viewport units.
>
> Here's how I understand it: When the element is first rendered, the browser caches the pixel equivalent of *6vw*. On a 1000px-wide viewport, this value is *60px*. When used inside `clamp()`, *6vw* will always equal *60px*, even if the window gets resized.
>
> When we use `vw` or `vh` elsewhere in the style, we guarantee that the browser will refresh the pixel equivalent for *all* viewport units in the style, including within our `clamp()` call.
>
> This seems like buggy behaviour to me, and hopefully it's something that will be fixed in future versions of Apple's browser.
>
> **All of that said:** it may not matter that the text size doesn't scale smoothly when the window is resized. In many cases, the *initial* value is the only thing that matters. Most users don't resize their windows, and even if they do, it's not the end of the world if the heading doesn't scale.

There's one more problem with our solution: we've introduced an accessibility violation.

Check out what happens when we zoom the page in/out:

The WCAG guidelines state that [text should be scalable up to 200%](https://www.w3.org/WAI/WCAG21/Understanding/resize-text.html). If the default font size is 32px, the user should be able to scale it up to 64px (in fact, many folks with poor vision will crank it up even further than that; 200% is the *minimum* recommendation).

When we use viewport units for our font sizes, that text is locked at that size. It won't be increased by zooming in or by bumping up the browser's default font size.

We can solve this problem by “mixing in” a relative unit:

To understand what's going on here, it helps for us to convert all of these units in our heads.

Each `vw` unit is 1% of the viewport width. With a 1000px-wide window, `4vw` will be 40px.

We then add this number with `1rem`. By default, 1rem equals 16px. Added together, our total font size at 1000px will be 56px (40px + 16px).

The first half of this equation is controlled by resizing the window. This table shows the calculated results for 3 different viewport widths.

|  | 400px | 800px | 1600px |
| --- | --- | --- | --- |
| 6vw | 24px | 48px | 96px |
| calc(4vw + 1rem) | 16 + 16 = 32px | 32 + 16 = 48px | 64 + 16 = 80px |
| calc(5vw + 2rem) | 20 + 32 = 52px | 40 + 32 = 72px | 80 + 32 = 112px |
| clamp( 2.5rem, 4vw + 1rem, 4rem) | 40px (clamped) | 32 + 16 = 48px | 64px (clamped) |

**The second half of the equation is controlled by the user's font size.** If the user doubles their default font size, `1rem` becomes equal to 32px, not 16px.

By mixing a viewport unit with a relative unit, we give the user control over the font size once more, allowing them to crank it up (albeit at a slower rate).

> Look ma, no calc!
>
> Earlier, we saw how `calc` lets us do math with our CSS values. You may be wondering why we didn't need to use it in this situation, like this:
>
> ```css
> h1 {
>   font-size: clamp(
>     1.5rem,
>     calc(4vw + 1rem),
>     3rem
>   );
> }
> ```
>
> As a courtesy, the `clamp` function (along with `min` and `max`) will automatically resolve any `calc`-style equations within. This helps keep our code a bit cleaner, with no nested function calls required.

## Use responsibly

Fluid typography is useful when it comes to headings and other large text elements, but I don't recommend using this strategy on smaller text like body text.

Our body text is already at the perfect size, without bumping it up or down. Viewport units tend to produce very-small text on mobile. And while users can pinch-zoom to read small text, it's not a pleasant experience.
