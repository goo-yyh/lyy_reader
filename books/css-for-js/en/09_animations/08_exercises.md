# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/07-exercises

## Pop-up Help Circle

Update the code below so that the help circle slides in from the bottom, after a short delay:

Specific requirements are mentioned in the code comments:

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> @keyframes slide-in {
>   from {
>     transform: translateY(
>       calc(100% + var(--spacing))
>     );
>   }
>   to {
>     transform: translateY(0%);
>   }
> }
> .help-circle {
>   --spacing: 32px;
>   position: fixed;
>   bottom: var(--spacing);
>   right: var(--spacing);
>   animation: slide-in 500ms backwards;
>   animation-delay: 1000ms;
> }
> ```

## Waving hand

Update the "waving hand" emoji below so that it actually waves at the user:

**Solution:**

> Video skipped.

> Solution code
>

>
> ```html
> <style>
> @keyframes wave {
>   from {
>     transform: rotate(-10deg);
>   }
>   to {
>     transform: rotate(30deg);
>   }
>
> }
>   .wave {
>     display: inline-block;
>     animation: wave 1000ms infinite alternate ease-in-out;
>     transform-origin: 75% 80%;
>   }
> </style>
>
> <p>
>   <span
>     class="wave"
>     role="img"
>     aria-label="Waving hand"
>   >
>     👋
>   </span>
> </p>
> ```
