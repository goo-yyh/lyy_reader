# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.04-shadow-exercises

## Tooltip with shadow

We're building a little tooltip, and we want the *whole thing* to have a shadow, including its tip!

Update the code below to match this design:

![A tooltip with a shadow that covers the entire thing](../../images/10_little_big_details_13_01_a_tooltip_with_a_shadow_that_covers_the_entire_thing.png)

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> .tooltip {
>   filter: drop-shadow(
>     0px 0px 16px hsl(0deg 0% 0% / 0.5)
>   );
> }
> ```

## Scrapbooking

Let's create a scrapbooking-inspired UI:

![A photo of a girl on a mountain, adorned with a heart sticker and a couple layers of fake paper](../../images/10_little_big_details_13_02_a_photo_of_a_girl_on_a_mountain_adorned_with_a_heart_sticker_and_a_couple_layers.png)

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> .wrapper {
>     width: 90%;
>     max-width: 500px;
>     margin: 0 auto;
>     box-shadow: inset 1px 2px 4px hsl(0deg 0% 0% / 0.3);
>     border-radius: 1px;
>   }
>   .card {
>     position: relative;
>     box-shadow: 1px 2px 4px hsl(0deg 0% 0% / 0.3);
>     border-radius: 1px;
>   }
>   .photo {
>     display: block;
>     width: 100%;
>     border-radius: 1px;
>   }
>   .sticker {
>     --height: 5rem;
>     position: absolute;
>     top: 0;
>     left: 0;
>     height: var(--height);
>     line-height: var(--height);
>     transform: translate(-40%, -40%);
>     filter: drop-shadow(
>       1px 2px 6px hsl(0deg 0% 0% / 0.5)
>     );
>   }
> ```
