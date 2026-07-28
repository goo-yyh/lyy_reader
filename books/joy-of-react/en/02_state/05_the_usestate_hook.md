# The useState Hook

Let's start by looking at a common example, a minimal “counter” demo.

The button increments the displayed count:

There's *a lot* going on here, so let's break it down.

Our goal is to keep track of the number of times the user has clicked the button. Whenever we have “dynamic” values like this, we need to use React state. State is used for values that change over time.

To create a state variable, we use the `useState` function. This function takes a single argument: the initial value. In this case, that value initializes to `0`. This value is chosen because when the page first loads, we've clicked the button 0 times.

`useState` is a *hook*. A hook is a special type of function that allows us to "hook into" React internals. We'll learn much more about hooks later in this course.

The `useState` hook returns an array containing two items:

1. The current value of the state variable. We've decided to call it `count`.
2. A function we can use to update the state variable. We named it `setCount`.

> Destructuring Assignment
>
> If you're not familiar with array destructuring, this syntax might look a little wild to you!
>
> To help you understand what's going on, here's the same logic, but expressed without using destructuring assignment:
>
> ```js
> const countArray = React.useState(0);
>
> const count = countArray[0];
> const setCount = countArray[1];
> ```
>
> You can learn more in the [“Array Destructuring” lesson 👀](../12_javascript_primer/08_array_destructuring.md) from the JavaScript Primer reference module.

## Naming conventions

When we create a state variable, we can name the two variables whatever we want. For example, this is equally valid:

```js
const [hello, world] = React.useState(0);
```

That said, it's customary to follow the “x, setX” convention:

```js
const [user, setUser] = React.useState();
const [errorMessage, setErrorMessage] = React.useState();
const [flowerBouquet, setFlowerBouquet] = React.useState();
```

The first destructured variable is the name of the thing we're tracking. The second variable prefixes that name with `set`, signifying that it's a function that can be called to change the thing. This is sometimes referred to as a “setter function”, since it sets the new value of the state variable.

> Importing the hook?
>
> Some React tutorials write this sort of code in a slightly different way:
>
> ```jsx
> import React, { useState } from 'react';
>
> function App() {
>   const [num, setNum] = useState(0);
>
>   return (
>     <div>{num}</div>
>   );
> }
> ```
>
> Instead of writing `React.useState`, we're importing the `useState` function at the top of the file and using it on its own, `useState`.
>
> **Here's the bottom line:** these methods are completely equivalent, and either one works just fine.
>
> Personally, I don't want to have to fuss with imports. It's a tiny distraction to me, and I'd rather write a few extra characters every time. But this is 100% personal preference, you can manage this however you wish.

## Initial value

React state variables can be given an initial value:

```js
const [count, setCount] = React.useState(1);
console.log(count); // 1
```

We can also supply a *function*. React will call this function on the very first render to calculate the initial value:

```js
const [count, setCount] = React.useState(() => {
  return 1 + 1;
});

console.log(count); // 2
```

This is sometimes called an *initializer function*. It can occasionally be useful if we need to do an expensive operation to calculate the initial value. For example, reading from Local Storage:

```js
const [count, setCount] = React.useState(() => {
  const saved = window.localStorage.getItem('saved-count');
  return saved === null ? 0 : Number(saved);
});
```

Local Storage saves strings on the user's device so they can be read on a later visit. The conversion is explicit because `getItem` returns a string or `null`, while this state value is a number.

The benefit is that the read happens during state initialization rather than on every re-render.

> Initializers must be pure
>
> In production, React uses the initializer when this component identity mounts and ignores it on later re-renders. In development Strict Mode, React may call the initializer twice to expose accidental side effects and ignore one result. The function must return the value without mutating external data.
>
> `window.localStorage` exists only in the browser. Code that can render on a server needs a server-safe initial path and must synchronize browser storage after hydration, or render this component only on the client.

> Hang on a sec… what?
>
> Several students have wondered why this "secondary form" makes a difference. Aren't we only calculating it once, in either case?
>
> What exactly is the difference between these two forms?
>
> ```js
> // Form 1:
> const [count, setCount] = React.useState(
>   window.localStorage.getItem('saved-count')
> );
>
> // Form 2:
> const [count, setCount] = React.useState(() => {
>   return window.localStorage.getItem('saved-count');
> });
> ```
>

>
> I think this is one of those cases where it's helpful to forget all about React, and to think of this as plain ol’ JavaScript.
>
> Let's say we have this function:
>
> ```js
> function run() {
>   console.log('Hello');
> }
> ```
>
> Whenever I call the `run` function, we'll log the word "Hello". If I call the function 5 times, I'd get 5 "Hello"s in the console.
>
> Now, suppose we tweak it:
>
> ```js
> function run() {
>   const sayHi = () => {
>     console.log('Hello');
>   };
> }
> ```
>
> Now, when I call the `run` function, nothing is logged to the console. That's because the `console.log` is packaged up in an inner function, `sayHi`. Every time we call the `run` function, we're *creating* a brand new `sayHi` function, but we're never *calling* it.
>
> Alright, now let's look at the React code again:
>
> ```js
> function Counter() {
>   const [count, setCount] = React.useState(
>     window.localStorage.getItem('saved-count')
>   );
> }
> ```
>
> Whenever we render the `Counter` component, this function will be called, and all of the code inside will run. We'll call `window.localStorage` on every single render, and pass the value into `React.useState`.
>
> Now, let's consider the secondary form:
>
> ```js
> function Counter() {
>   const [count, setCount] = React.useState(() => {
>     return window.localStorage.getItem('saved-count');
>   });
> }
> ```
>
> In this case, we're *creating a function*:
>
> ```js
> () => {
>   return window.localStorage.getItem('saved-count');
> }
> ```
>
> This *function* is being passed into `React.useState()`. And so it's up to React to decide what to do with it.
>
> React uses this function while initializing the mounted state. On subsequent re-renders, React ignores it because the state already exists. Development Strict Mode may call a pure initializer twice during that initialization check, but it still does not run on every re-render.
>
> ---
>
> I recognize that this stuff is complicated, *especially* if you're not already super comfortable with JavaScript 😅. Fortunately, this isn't something you *need* to understand right now. I suspect it'll click for you as you get more experience working with functions in JavaScript.
