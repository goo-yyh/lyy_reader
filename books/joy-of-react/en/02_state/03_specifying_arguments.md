# Specifying Arguments

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/02.01-args

Here's a conundrum? for you: what if we want to specify *arguments* to this function?

For example, let's suppose that our function is called `setTheme`, and we'll use it to change the user's color theme from Light Mode to Dark Mode.

In order for this to work, we need to supply the name of the theme we're switching to, like this:

```js
// Switch to light mode:
setTheme('light');

// Switch to dark mode:
setTheme('dark');
```

How do we do this, though?

If we pass `setTheme` as a *reference* to `onClick`, we can't supply arguments:

```jsx
// 🚫 Invalid: calls the function without 'dark'
<button onClick={setTheme}>
  Toggle theme
</button>
```

In order to specify the argument, we need to wrap it in parentheses, but then it gets called right away:

```jsx
// 🚫 Invalid: calls the function right away
<button onClick={setTheme('dark')}>
  Toggle theme
</button>
```

We can solve this problem with a **wrapper function:**

```jsx
// ✅ Valid:
<button onClick={() => setTheme('dark')}>
  Toggle theme
</button>
```

We're creating a brand-new anonymous arrow function, `() => setTheme('dark')`, and passing it to React. When the user clicks the button, the function will run, and the code *inside* the function is executed (`setTheme('dark')`).

If you're not super comfortable with arrow functions, be sure to check out the [“Arrow Functions” primer lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions).

If it's still confusing, there's no need to worry: this pattern is *very* common in React, and there will be ample opportunity in this course for you to become familiar and comfortable with it!

> Bad for performance?
>
> You may have heard that creating anonymous functions like this is bad for performance.
>
> There's *a lot* of misinformation out there around this topic, and it's frustrating to me because it makes developers worry about things they *really* don't need to be worrying about.
>
> To quickly summarize:
>
> - There isn't a measurable performance difference between creating anonymous functions vs. named functions. Same thing for arrow vs. traditional functions.
> - The cost of creating a new function is extremely low. Even low-end devices can create
>
>   hundreds of thousands
>
>   of functions in the span of a human blink.
> - React has a built-in event delegation system that implements a bunch of optimizations for us.
>
> Now, there *is* a kernel of truth to the concerns around functions in React, but React gives us a tool to manage them. It's called `useCallback`, and we'll learn about it in Module 3.

> What about .bind?
>
> There is another way we could have solved this problem: using the function `bind` method:
>

>
> ```jsx
> // ✅ Valid:
> <button onClick={setTheme.bind(null, 'dark')}>
>   Toggle theme
> </button>
> ```
>
> While this method works just fine, it's much less conventional in the React community, and there's no clear advantage. I suggest using anonymous wrapper functions instead.*
