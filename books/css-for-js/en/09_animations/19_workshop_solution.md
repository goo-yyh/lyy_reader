# Workshop Solution

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/18-workshop-solution

> Outdated code in solution videos
>
> Since filming these solution videos, I have migrated this workshop from create-react-app to Vite, and updated React to 19. This required a few small changes in terms of file structure. For example, file extensions have been changed from `.js` to `.jsx`, since Vite doesn’t allow JSX in plain JS files.
>
> The [solution code](https://github.com/css-for-js/sole-and-ankle-animated-v2/compare/main...solution) has been updated, so please use that as your source of truth, rather than what’s in the videos.

## Exercise 1: Sneaker Zoom

> Video skipped.

- View the code on Github

Each exercise in this workshop encourages you to extend or replace the given animation. Here's an example of how I'd tackle the “Stretch Goal” part of this, by using CSS filters and rotation to enhance the effect:

> Video skipped.

## Exercise 2: Navigation link flip-up

> Video skipped.

- View the code on Github

> Fixing an accessibility issue
>
> In the video above, we wind up with the following markup:
>
> ```jsx
> <Wrapper {...delegated}>
>   <MainText>{children}</MainText>
>   <HoverText>{children}</HoverText>
> </Wrapper>
> ```
>
> There's an accessibility issue here; because `{children}` is repeated twice, folks who use screen readers will hear the link text twice (eg. "Sale Sale" instead of "Sale").
>
> We can fix this by adding `aria-hidden` to one of the wrappers:
>
> ```jsx
> <Wrapper {...delegated}>
>   <MainText>{children}</MainText>
>   <HoverText aria-hidden={true}>{children}</HoverText>
> </Wrapper>
> ```
>
> This change has been added to the solution on Github. Thanks to Discord user Penguin for reporting it!

## Exercise 3: Modal enter animation

> Different dialog library used
>
> In the [Module 5 workshop solution](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/20.01-workshop-solution#significant-differences-here), I explained that this workshop was updated from Reach UI to [Radix Primitives](https://www.radix-ui.com/primitives/). This means that the code you’ll see in this solution video will differ a bit from what you have in your own repository.
>
> The good news is that the final code is actually a bit simpler, due to how overlays work in Radix Primitives. The bad news is that the solution video does some no-longer-necessary work (creating a separate `<Backdrop>` element, around the 4 minute mark).

> Video skipped.

- View the code on Github
