# Workshop Solution

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/20.01-workshop-solution

> Outdated code in solution videos
>
> Since filming these solution videos, I have migrated this workshop from create-react-app to Vite, and updated React to 19. This required a few small changes in terms of file structure. For example, file extensions have been changed from `.js` to `.jsx`, since Vite doesn’t allow JSX in plain JS files.
>
> The [solution code](https://github.com/css-for-js/sole-and-ankle-revisited-v2/compare/main...solution) has been updated, so please use that as your source of truth, rather than what’s in the videos.

## Exercise 1: Breakpoints setup

> Video skipped.

- View the code on Github

## Exercise 2: Mobile header

> Video skipped.

**Correction:** The `border-top` declaration on `Header` should have been in the `tabletAndSmaller` media query. This has been fixed in the solution source code on Github:

- View the code on Github

## Exercise 3: Tweaks to the main view

> Video skipped.

- View the code on Github

## Exercise 4: Mobile menu modal

> Significant differences here
>
> As I mentioned above, these videos were filmed using an older build tool. For the most part, these changes haven’t really affected the code we write in these exercises, but this particular exercise is an exception.
>
> The following solution video uses Reach UI, a tool which has since become abandoned and unmaintained. When I updated the workshops, I also switched from Reach UI to [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction).
>
> This library solves the same problem, but it’s a completely different tool, and the solution video below has not been updated. I think it’s still worth watching, since the general styling approach is the same, but do keep in mind that you can’t follow along exactly.
>
> I’ve updated the [solution code on Github](https://github.com/css-for-js/sole-and-ankle-revisited-v2/commit/6b6ffaec82a4508245ecd676e763903947aec4fb) to use Radix Primitives, so please refer to that to see my updated solution.

> Video skipped.

- View the code on Github

> Alternative solution
>
> Radix Primitives can either be used in an “uncontrolled” mode (where it manages the open/closed state internally), or a “controlled” mode (where we manage the state ourselves). For my solution, I chose to go with a controlled approach, managing our own state variable and controlling Radix’s Dialog with its `open` and `onOpenChange` props.
>
> Alternatively, we could have wrapped all of the elements in `Header.js` within Radix’s `Dialog.Root`, and used its `Dialog.Trigger` component for the hamburger button.
>
> **Which approach is better?** It really depends on the circumstances. The uncontrolled approach can be a bit simpler, but it also sacrifices a bit of flexibility. Ultimately, I think both approaches are perfectly valid.

## Exercise 5: Fluid desktop navigation

> Video skipped.

- View the code on Github

## Exercise 6: Theming with CSS variables

> Video skipped.

- View the code on Github
