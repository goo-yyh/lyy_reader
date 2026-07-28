# Workshop Solution

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/19.01-workshop-solution

> Outdated code in solution videos
>
> Since filming these solution videos, I have migrated this workshop from create-react-app to Vite, and updated React to 19. This required a few small changes in terms of file structure. For example, file extensions have been changed from `.js` to `.jsx`, since Vite doesn’t allow JSX in plain JS files.
>
> The [solution code](https://github.com/css-for-js/new-grid-times-v2/compare/main...solution) has been updated, so please use that as your source of truth, rather than what’s in the videos.

## Exercise 1: Header

> Video skipped.

- View the code on Github

## Exercise 2: Prep and Polish

This exercise has 3 sub-tasks, so they've each been given their own video:

### Text truncation

> Video skipped.

Discord user Pawan discovered a more elegant solution to this problem: instead of using `AbstractWrapper` to prevent the paragraph from showing below the ellipsis, we can set `align-self: start` on the paragraph tag. This prevents it from stretching.

### Story borders

> Video skipped.

### Opinion avatars

> Video skipped.

- View the code on Github

I also recorded a quick video that addresses the use of `white-space: pre-wrap` in this project:

> Video skipped.

## Exercise 3: Main story grid

> Video skipped.

- View the code on Github

## Exercise 4: Specialty story grid

> Video skipped.

**Correction:** The `min-width: 220px` declaration causes problems on windows around 500px wide. We can fix it by pushing it inside the `tabletAndUp` media query:

```js
const SportsStoryWrapper = styled.div`
  @media ${QUERIES.tabletAndUp} {
    min-width: 220px;
  }
`;
```

- View the code on Github

> A simpler approach?
>
> This solution includes the following CSS:
>
> ```jsx
> const Wrapper = styled.div`
>   @media ${QUERIES.tabletAndUp} {
>     grid-template-columns: minmax(0px, auto);
>   }
> `;
> ```
>
> I think I chose this declaration because I was in “minmax” thinking mode, but a student pointed out that the following snippet works just as well, and is a bit more straightforward:
>
> ```jsx
> const Wrapper = styled.div`
>   @media ${QUERIES.tabletAndUp} {
>     grid-template-columns: 100%;
>   }
> `;
> ```
>
> Our goal is to wind up with a single column with a defined width (that the child grids can use), and so we don't need to involve `minmax`.

## Exercise 5: Footer

> Video skipped.

- View the code on Github
