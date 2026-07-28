# Exercises (pt. 2)

Source: https://courses.joshwcomeau.com/css-for-js/03-components/09-exercises-pt2

Now that we've covered global styles and interpolations, let's get some more practice!

These exercises take the same form as the last set: convert some vanilla-CSS snippets to use styled-components exclusively.

## Framed art

*Note:* You'll need to use [`createGlobalStyle`](https://styled-components.com/docs/api#createglobalstyle) in this exercise. This method has been imported for you, at the top of the `/App.js` file.

**Solution:**

> Video skipped.

> Fragments?
>
> In this solution video, I use a “fragment” to return multiple top-level elements from my `App` component. I've heard from some bewildered students who have pointed out that I haven't introduced or explained fragments at all! 😅
>
> If you're not familiar with fragments, and you'd like to learn a bit of React, you can read on:
>

>
> Here's the deal. We can't return multiple top-level elements in React. It produces a syntax error:
>
> ```jsx
> function App() {
>   // 🚫 Syntax error:
>   return (
>     <p>Hello</p>
>     <p>World</p>
>   )
> }
> ```
>
> This isn't really a React limitation, it's a JavaScript one! It's equivalent to us trying to do something like this:
>
> ```jsx
> function someFunction() {
>   // 🚫 Syntax error:
>   return (
>     "hello"
>     "world"
>   )
> }
> ```
>
> In the old days, we would solve this by wrapping our React elements in a `<div>`:
>
> ```jsx
> function App() {
>   // ✅ Problem solved!
>   return (
>     <div>
>       <p>Hello</p>
>       <p>World</p>
>     </div>
>   )
> }
> ```
>
> This works, but it's a bit of a bummer that we're polluting the DOM with an extra `<div>`, just to make React/JavaScript happy!
>
> Fragments are a solution to this problem. They allow us to return multiple elements *without* adding anything else to the DOM:
>
> ```jsx
> function App() {
>   return (
>     <>
>       <p>Hello</p>
>       <p>World</p>
>     </>
>   )
> }
> ```
>
> Fragments are handy, and if you're a React developer, they're definitely a tool you should keep in your back pocket. You can learn more about fragments in the [official docs](https://react.dev/reference/react/Fragment).
>
> I'm sorry for any confusion! I probably should've mentioned this earlier.

## Icon Buttons

In this exercise, your task is once again to convert vanilla CSS to use styled-components.

**Solution:**

> Video skipped.
