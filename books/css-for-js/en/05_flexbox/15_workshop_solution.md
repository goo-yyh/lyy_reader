# Workshop Solution

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/14-workshop-solution

> Outdated code in solution videos
>
> Since filming these solution videos, I have migrated this workshop from create-react-app to Vite, and updated React to 19. This required a few small changes in terms of file structure. For example, file extensions have been changed from `.js` to `.jsx`, since Vite doesn’t allow JSX in plain JS files.
>
> The [solution code](https://github.com/css-for-js/sole-and-ankle-v2/compare/main...solution) has been updated, so please use that as your source of truth, rather than what’s in the videos.

There are a lot of different moving pieces in this one! Let's explore them in turn.

## Exercise 1: Superheader

> Video skipped.

- View the code on Github

> Height fix
>
> In the solution, we set the height of the superheader explicitly:
>
> ```jsx
> const Wrapper = styled.div`
>   height: 40px;
> `;
> ```
>
> This can cause problems if the user bumps up their default font size. Instead, we should either set `min-height: 40px` (so that it can grow as necessary), or `height: 2.5rem` (so that it scales smoothly with font size).

## Exercise 2: Header

> Video skipped.

- View the code on Github

As mentioned in Exercise 1, we shouldn't set `height` in pixels. I've updated this solution to use rems.

## Exercise 3: Shell

> Video skipped.

- View the code on Github

## Exercise 4: Sneaker Grid

This exercise has two distinct parts, so it's split into two distinct videos!

### Part A: Grid layout with Flexbox

> Video skipped.

- View the code on Github

**Correction:** At around the 6-minute mark, I mention that the elements sit on one line because of `flex-shrink`. In fact, the reason they compress so much is because `flex: 1` also sets `flex-basis` to `0`.

### Part B: Price and Flag touches

> Video skipped.

- View the code on Github

**Correction:** The font size in the flag should be `${14 / 16}rem;`, not `${14 / 18}rem;`.

> Forgotten: border radius!
>
> So, one thing I totally missed: the design has rounded corners on the shoe images! Sorry about that. 😅
>
> We can fix this by applying the following `border-radius` declaration:
>
> ```jsx
> // ShoeCard.js
> const Image = styled.img`
>   width: 100%;
>   border-radius: 16px 16px 4px 4px;
> `;
> ```
>
> I got these values from the Figma design:
>
> ![](../../images/05_flexbox_15_01_figma_radius.png)
>
> By applying the border-radius directly to the image, we sidestep potential complications (the alternative is to apply it to the `<Wrapper>` and then clip the corners with `overflow: hidden`, but this will also clip our nifty flags!).
