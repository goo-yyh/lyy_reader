# Why the Dance?

React's state API can look verbose compared with compiler-driven frameworks such as Svelte. Understanding why React needs a state setter reveals two important constraints: ordinary local variables are not observable, and a component's local variables are recreated every time its function runs.

Let's start by looking at a typical React setup:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

A tempting simplification is to replace state with a local variable:

```jsx
function App() {
  let count = 0;

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          count = count + 1;
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

It looks simpler, but it doesn't work in React.

Well, here's the thing: JavaScript doesn't give us a way to “observe” variables. When we reassign the `count` variable from `0` to `1`, nothing happens as a result.

The only way to update the UI in React is to trigger a *re-render*. And because we can't observe variables, React has no way of knowing that changing the `count` variable should trigger a re-render!

Svelte can make assignments reactive because `.svelte` components are processed by a compiler. Their `<script>` blocks still use JavaScript, but the component syntax and reactive features are compiled into the update logic needed at runtime. In modern Svelte, this reactivity is expressed explicitly with APIs such as the `$state` rune.

Now, let's say that we have a magic wand, and we can change the React API however we want. Maybe we can do something like this:

```jsx
import React from 'react';

function App() {
  let count = 0;

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          count = count + 1;
          React.reRender();
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

We change the `count` variable, and then we explicitly tell React to re-render with a made-up `React.reRender()` function call.

Well, even if this method existed, it still wouldn't work. 😬

To understand why, let's step outside of React, and consider this from a vanilla JS perspective:

```js
function helloWorld() {
  let count = 0;
  count = count + 1;
}
```

When we call this `helloWorld()` function, we initialize a `count` variable, but it's scoped to this `helloWorld` function. We then increment it, and then the function wraps up.

Suppose we call this function multiple times in a row:

```js
function helloWorld() {
  let count = 0;
  count = count + 1;
}

helloWorld();
helloWorld();
helloWorld();
helloWorld();
```

In each case, `count` will be re-initialized to `0`, and incremented to `1`. It doesn't “remember” the value from the previous function call!

Now, let's look again at our React example:

```jsx
import React from 'react';

function App() {
  let count = 0;

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          count = count + 1;
          React.reRender();
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

When we “render a component” in React, we invoke the function. This means that whenever `App` renders, it runs all this code again. We create a new `count` variable which is initialized to 0. It's the same problem!

What we would need to do is to save the value outside this component, somewhere inside React. Then, we could pluck it out. Maybe something like this:

```jsx
import React from 'react';

function App() {
  let count = getValueForState({ initialValue: 0 });

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          React.reRender(count + 1);
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

**In fact, this is pretty much what the `useState` hook does!**

Let's look at the original code again:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

We create a `count` state variable with the `useState` function. This value lives on the *component instance*, something we'll learn about shortly.

This function gives us the current value of `count`, as well as a `setCount` function. This function has two purposes:

1. It allows us to change the value of `count`. This is the main thing we think of.
2. It signals to React that a re-render is required, like our hypothetical `React.reRender()` method!

The setter therefore does two jobs: it stores the next value outside the component function, and it schedules another render. Compiler-driven frameworks and React expose this machinery differently, but both still need a way to preserve reactive data and update the UI when that data changes.
