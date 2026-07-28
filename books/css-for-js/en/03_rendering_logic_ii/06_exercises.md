# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/06-exercises

## Bubble Border

Absolute positioning can be very useful when it comes to creating whimsical flourishes! Let's create a “bubble border”:

![A pink box with 3 pink circles hung in the top-left corner](../../images/03_rendering_logic_ii_06_01_a_pink_box_with_3_pink_circles_hung_in_the_top_left_corner.svg)

```html
<style>
  .box {
    height: 150px;
    margin: 64px;
    border: 4px solid palevioletred;
  }
</style>

<div class="box">
  <div class="big circle"></div>
  <div class="medium circle"></div>
  <div class="small circle"></div>
</div>
```

**The solution:**

> Video skipped.

The `inherit` value used in this solution is described in more detail in the [“Built-in Declarations and Inheritance” lesson](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance#forcing-inheritance).

> Crosshair measuring tool?
>
> The rectangle tool I'm using to measure in this video is the default screenshot tool built into macOS. For folks not on macOS, you can check out [PowerToys](https://docs.microsoft.com/en-us/windows/powertoys/screen-ruler) / [Greenshot](https://getgreenshot.org/) (Windows) or [screenruler](https://gnomecoder.wordpress.com/screenruler/) / [KRuler](https://invent.kde.org/graphics/kruler) (Linux).
>
> I've created a Treasure Trove entry about [measuring sizes and distances on-screen](https://courses.joshwcomeau.com/css-for-js/treasure-trove/008-pixel-measurement), with tons of great tricks and recommendations.

## “New and Improved!” flag

Let's suppose we're building an e-commerce app for a very fancy watch company.

We've been given the following mockup:

![Mockup of a watch](../../images/03_rendering_logic_ii_06_02_mockup_of_a_watch.png)

Below, you'll find that *most* of the cosmetic styles have been applied, but it's up to you to add that “New and Improved!” flag.

**Acceptance Criteria:**

- The yellow flag should be floating above the image, using absolute positioning. There should be 8px between the top of the card and the flag. It should stick out horizontally by 8px.
- The corners of the flag should be rounded: 4px on the left edges, and 1rem on the right edges.
  
  *

```html
<article>
  <div class="product-photo">
    <img
      alt="Product photo of a minimal watch"
      src="https://courses.joshwcomeau.com/cfj-mats/watch-rachit-tank.jpg"
    />
  </div>
  <div class="flag">
    New and Improved!
  </div>
  <h2>
    Novus Watch
    <span class="subtitle"
      >Series IV</span
    >
  </h2>
  <p>
    The pinnacle of fashion and tech.
    This wearable piece is an homage to
    gilded palaces and minimal regalia,
    combining nouveau-deco and brutalism
    influences in a compact, Swiss-made
    watch.
  </p>
</article>
```

**Solution:**

> Video skipped.

**Correction:** In the video, I claim that the right-side corners will stay rounded even when the font size changes. This is true when the user changes their default font size, but *not* true when we change the font size of the `.flag` class. In order to scale with the `font-size` property, we need to use the *em* unit instead of *rem*. I've updated the solution code below.

Much later in the course, we'll learn about [how the border-radius algorithm works](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius).

> Solution code
>

>
> ```css
> article {
>   position: relative;
>   max-width: 320px;
>   margin: 0 auto;
>   padding: 16px;
>   border-radius: 8px;
>   background: white;
>   box-shadow: 0px 2px 8px
>     hsl(238deg 28% 50% / 0.5);
> }
>
> .flag {
>   position: absolute;
>   top: 8px;
>   left: -8px;
>   padding-left: 8px;
>   padding-right: 16px;
>   background: hsl(50deg 95% 85%);
>   font-size: 0.875rem;
>   font-weight: 500;
>   line-height: 2rem;
>   box-shadow: 0px 1px 2px
>     hsl(50deg 45% 45% / 0.2);
>   border-radius: 4px 1em 1em 4px;
> }
> ```
