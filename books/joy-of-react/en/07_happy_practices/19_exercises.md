# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/08.02-immer-exercises

Alright, let's get some practice with Immer!

## Gradient Generator

Below, you'll find our previous solution for the Gradient Generator, using `useReducer`. Your job is to update it to use Immer.

**Acceptance Criteria:**

- You should use the
  
  produce
  
  function from Immer to produce the new state, within the
  
  reducer
  
  function
- Tweak the state-updating logic to edit the draft state using mutation, instead of returning a new state object.
- The import has already been provided for you, just under the
  
  React
  
  import.

**Solution:**

> Video skipped.

> Named vs. default export
>
> In this video, I'm importing the `produce` function as if it was a *default* export:
>
> ```js
> import produce from 'immer';
> ```
>
> In the previous lesson, however, we import a *named* export:
>
> ```js
> import { produce } from 'immer';
> ```
>
> In a recent version of Immer (v 10.0), the `produce` function was switched from the default export to a named export. I've updated all of the lessons / playgrounds, but the solution videos still show the old import style.
>
> Fortunately, this is the only substantial difference; the `produce` function itself works the same way (with some edge-case exceptions, you can [check out the release notes](https://github.com/immerjs/immer/releases/tag/v10.0.0) if you're curious).
>
> Sorry for any confusion!

> Solution code
>

>
> ```jsx
> function reducer(state, action) {
>   return produce(state, (draftState) => {
>     switch (action.type) {
>       case 'add-color': {
>         draftState.numOfVisibleColors += 1;
>         break;
>       }
>
>       case 'remove-color': {
>         draftState.numOfVisibleColors -= 1;
>         break;
>       }
>
>       case 'change-color': {
>         draftState.colors[action.index] = action.value;
>         break;
>       }
>     }
>   });
> }
> ```
