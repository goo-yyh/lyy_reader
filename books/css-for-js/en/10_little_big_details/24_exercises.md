# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.05-gradient-exercises

## Image overlay gradient

Earlier, we saw how an easing gradient can remove the harsh line on image overlays:

![Two dogs floating near the top, with a text overlay: “Dogs from Above”](../../images/10_little_big_details_24_01_two_dogs_floating_near_the_top_with_a_text_overlay_dogs_from_above.png)

Let's create this UI from scratch, using an easing gradient to smooth out the harsh transition.

To generate the easing gradient, you can use Andreas Larson's [Easing Gradients tool](https://larsenwork.com/easing-gradients/#editor).

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> figure {
>   position: relative;
>   margin: 0;
>   width: min-content;
> }
> figure .photo {
>   display: block;
>   width: 300px;
>   height: 200px;
>   object-fit: cover;
> }
> figcaption {
>   position: absolute;
>   bottom: 0;
>   left: 0;
>   right: 0;
>   height: 50%;
>   padding: 16px;
>   color: white;
>   display: flex;
>   align-items: flex-end;
>   text-shadow: 0px 0px 3px hsl(0deg 0% 0% / 0.5);
>   background: linear-gradient(
>     to bottom,
>     hsla(0, 0%, 0%, 0) 0%,
>     hsla(0, 0%, 0%, 0.011) 10.8%,
>     hsla(0, 0%, 0%, 0.041) 20.6%,
>     hsla(0, 0%, 0%, 0.088) 29.5%,
>     hsla(0, 0%, 0%, 0.149) 37.5%,
>     hsla(0, 0%, 0%, 0.22) 44.8%,
>     hsla(0, 0%, 0%, 0.299) 51.5%,
>     hsla(0, 0%, 0%, 0.383) 57.6%,
>     hsla(0, 0%, 0%, 0.467) 63.3%,
>     hsla(0, 0%, 0%, 0.551) 68.7%,
>     hsla(0, 0%, 0%, 0.63) 73.9%,
>     hsla(0, 0%, 0%, 0.701) 78.9%,
>     hsla(0, 0%, 0%, 0.762) 83.9%,
>     hsla(0, 0%, 0%, 0.809) 89.1%,
>     hsla(0, 0%, 0%, 0.839) 94.4%,
>     hsla(0, 0%, 0%, 0.85) 100%
>   )
> }
> ```

## Overlapping shapes

Gradients can be used to create some pretty nifty patterns.

For example, with `linear-gradient`, we can create these overlapping triangles:

![Decorative background](../../images/10_little_big_details_24_02_decorative_background.png)

We can use `radial-gradient` to create overlapping circles:

![Decorative background](../../images/10_little_big_details_24_03_decorative_background.png)

Your task is to recreate both of these effects! You should have a different class for each background (eg. `.linear-slopes`, `.radial-slopes`).

**Solution:**

> Video skipped.

> Solution code
>

>
> ```html
> <style>
>   html {
>     --blue-bg: hsl(230deg 40% 20%);
>     --blue-darker: hsl(230deg 40% 24%);
>     --blue-dark: hsl(230deg 40% 28%);
>   }
>
>   .linear-slopes {
>     background: linear-gradient(
>       calc(180deg - 20deg),
>       transparent 0%,
>       transparent 49.99%,
>       var(--blue-dark) 50%,
>       var(--blue-dark) 100%
>     ),
>     linear-gradient(
>       calc(180deg + 20deg),
>       transparent 0%,
>       transparent 49.99%,
>       var(--blue-darker) 50%,
>       var(--blue-darker) 100%
>     );
>   }
>
>   .radial-slopes {
>     background: radial-gradient(
>       circle at 100% 120%,
>       var(--blue-dark) 0%,
>       var(--blue-dark) 49.99%,
>       transparent 50%,
>       transparent 100%
>     ), radial-gradient(
>       circle at 20% 100%,
>       var(--blue-darker) 0%,
>       var(--blue-darker) 49.99%,
>       transparent 50%,
>       transparent 100%
>     )
>   }
> </style>
>
> <div class="background radial-slopes"></div>
> ```

Thanks to students `spk265` and `Erik André` for helping [come up with this exercise](https://discord.com/channels/783425607492304947/785629663929958420/835053957423562772)!

## Trophy display

As we've seen, conic gradients can be used to create a glow / spotlight effect. I use this effect on the [course marketing page](https://css-for-js.dev/) as a decorative flourish, for the highest tier:

![A gold trophy in front of a conic gradient](../../images/10_little_big_details_24_04_a_gold_trophy_in_front_of_a_conic_gradient.png)

Your goal is to update the code playground below to create a similar effect. Here's the mockup:

![Solution preview](../../images/10_little_big_details_24_05_solution_preview.png)

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> html {
>   --dark-gold: hsl(34deg 90% 45%);
>   --gold: hsl(44deg 80% 70%);
>   --light-gold: hsl(44deg 100% 85%);
> }
> .wrapper {
>   position: relative;
>   height: 325px;
>   max-width: 550px;
>   display: flex;
>   justify-content: center;
>   margin: auto;
>   background-color: var(--gold);
>   border-radius: 10000px 10000px 1000px 1000px;
>   background-image: conic-gradient(
>     from 90deg at 50% 100%,
>     var(--dark-gold) 50%,
>     var(--gold) 62.5%,
>     var(--light-gold) 75%,
>     var(--gold) 87.5%,
>     var(--dark-gold) 100%
>   )
> }
> .trophy {
>   transform-origin: center bottom;
>   transform: scale(1.4) translateY(16px);
> }
> ```
>
> I filmed this solution video before I knew about the [100vmax radius trick](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.02-circular-radius#using-vmax-instead). We can also solve this problem using these values:
>
> ```css
> .wrapper {
>   border-radius: 100vmax 100vmax 10vmax 10vmax;
> }
> ```
