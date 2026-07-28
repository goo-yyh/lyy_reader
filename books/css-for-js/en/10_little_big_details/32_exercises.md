# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.04-exercises

## Drop-in text

Using clip-path and a keyframe animation, recreate the following effect:

For bonus points, use a transform to accentuate the effect!

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> @keyframes unfurl {
>   from {
>     transform: translateY(-10px);
>     clip-path: polygon(
>       0% 0%,
>       100% 0%,
>       100% 0%,
>       0% 0%
>     );
>   }
>   to {
>     transform: translateY(0px);
>     clip-path: polygon(
>       0% 0%,
>       100% 0%,
>       100% 100%,
>       0% 100%
>     );
>   }
> }
>
> .highlighted {
>   background: hsl(50deg 100% 70%);
>   padding: 12px 24px;
>   font-size: 1.25rem;
>   font-weight: bold;
>   width: -moz-fit-content;
>   width: fit-content;
>   border-radius: 4px;
>   animation: unfurl 1000ms;
> }
> ```

## Rising nav link

In this exercise, our goal is to recreate this effect:

As we saw in the last module's workshop, we'll need to edit the markup in order to achieve this effect. Be sure to think about the accessibility implications as well.

For the pink color, you can use `hsl(333deg 100% 50%)` (or any color you like!).

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> function NavLink({ href, children }) {
>   return (
>     <NavLinkAnchor href={href}>
>       {children}
>       <Revealed aria-hidden={true}>
>         {children}
>       </Revealed>
>     </NavLinkAnchor>
>   );
> }
>
> const NavLinkAnchor = styled.a`
>   display: block;
>   position: relative;
>   text-decoration: none;
>   color: inherit;
>   font-weight: 500;
>   font-size: 1.25rem;
> `;
>
> const Revealed = styled.span`
>   color: hsl(333deg 100% 50%);
>   position: absolute;
>   top: 0;
>   left: 0;
>   filter: drop-shadow(0px 0px 4px white);
>   clip-path: polygon(
>     0% 100%,
>     100% 100%,
>     100% 100%,
>     0% 100%
>   );
>   transition: clip-path 1000ms;
>
>   ${NavLinkAnchor}:hover & {
>     clip-path: polygon(
>       0% 0%,
>       100% 0%,
>       100% 100%,
>       0% 100%
>     );
>     transition: clip-path 300ms;
>   }
> `;
> ```
>
> **Note:** You might think it's preferable to use a pseudo-element like `::after` to include the duplicate text, but this can introduce accessibility issues. Some screen-readers will read out the content within `::before` / `::after` ([Source](https://accessibleweb.com/question-answer/how-is-css-pseudo-content-treated-by-screen-readers/)).
>
> It's better to use a secondary element and use `aria-hidden` to make sure screen-readers don't voice both instances.
