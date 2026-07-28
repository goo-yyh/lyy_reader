# Running on Mount

This section explores how we might build an “auto-focusing” text input, one that captures focus when the component mounts.

## Focusing an input after mount

Suppose we have the following code:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  return (
    <main>
      <form>
        {/* I want to focus this input on mount: */}
        <input
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <button>Search</button>
      </form>
    </main>
  );
}
```

We can capture a *reference* to that input with the `useRef` hook, as we saw earlier:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef(null);

  return (
    <main>
      <form>
        <input
          ref={inputRef}
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <button>Search</button>
      </form>
    </main>
  );
}
```

Input DOM nodes have a `.focus()` method we can call to focus it, but how do I do it on mount?

I can try to do it right in the render:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef(null);
  inputRef.current.focus();

  // ✂️
}
```

Unfortunately, this leads to an error:

Cannot read properties of null (reading 'focus').

The trouble is that during render, `inputRef.current` is still `null`. React attaches the DOM node during the commit.

The solution is to use the `useEffect` hook:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // ✂️
}
```

Critically, we're passing an *empty dependency array*. This says that the Effect has no reactive dependencies. It runs after the initial commit for each mount; root-level Strict Mode also performs one extra development-only setup and cleanup check.

Effects run after commits when their dependencies require it. This structure focuses the input when this component mounts.

> The “autofocus” attribute
>
> HTML form inputs have an `autofocus` property that can be used to automatically focus the element on page load:
>
> ```html
> <input autofocus type="text" />
> ```
>
> In JSX, the prop is `autoFocus`:
>
> ```jsx
> <input autoFocus type="text" />
> ```
>
> For a simple input that should receive focus whenever it mounts, prefer `autoFocus`. Use a ref and an Effect when focus depends on application logic, must be coordinated with another system, or targets a node selected at runtime. In either case, move focus deliberately: unexpected focus changes can disorient keyboard and screen-reader users.

## Subscriptions

Let's suppose we want to track the user's cursor position. Whenever they move their mouse, we'll update some state.

We can add `onMouseMove` event handlers to specific DOM nodes, like this:

```jsx
<div
  onMouseMove={event => {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }}
>
```

This will only work while the user is hovering over this particular `<div>`, though… What if we want to track their cursor position no matter where the mouse is within the viewport?

Before reading the solution, consider which browser API can observe pointer movement across the whole window.

> Hint
>
> In order to listen for global events, you can use `window.addEventListener`. For more information, check out the [“Global Events” Lesson 👀](../12_javascript_primer/17_global_events.md) from the JavaScript Primer.
>
> Specifically, you'll want to listen for `mousemove` events. You can get the cursor position using `event.clientX` and `event.clientY`.

```jsx
import React from 'react';

function MouseCoords() {
  const [
    mousePosition,
    setMousePosition
  ] = React.useState({ x: 0, y: 0 });

  return (
    <div className="wrapper">
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </div>
  );
}

export default MouseCoords;
```

Let's talk through it:

To listen for global mouse-move events, we need to use `window.addEventListener`. We can register it in an effect hook, like this:

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);
});
```

At first glance, this *seems* to work, **but there are two problems with this approach.**

First, we aren't cleaning up our event listener. Every subscription created by an Effect needs a matching unsubscribe operation.

The issue I want to talk about is that **we're adding multiple event listeners.**

Because we haven't specified a dependency array, this effect will run after every single render. That means every time the user's mouse position changes, we call `window.addEventListener` *again*. If 100 mouse-move events fire, we'll have 100 event listeners.

**`window.addEventListener` is a subscription.** We only want to subscribe once, when the component first mounts.

Here's the complete subscription:

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);

  return () => {
    window.removeEventListener('mousemove', handleMouseMove);
  };
}, []);
```

`window.addEventListener` is a browser Web API, not part of React. It starts a long-running subscription that calls our callback whenever a `mousemove` event is detected.

It's the same story with many other situations, like:

- Running an interval
- Opening a web socket connection
- Using ResizeObserver

## Comparing the execution paths

I have some illustrations that show visually what's going on here.

With an empty dependency array, production performs one setup per mount after the initial commit, starting a single long-running process:

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_01_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

*Without* the empty dependency array, however, our effect runs after every render, starting multiple long-running processes:

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_02_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

Here are the diagrams:

**With an empty dependency array:**

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_03_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

**With no dependency array:**

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_04_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

And Here's the final solution:

```jsx
import React from 'react';

function MouseCoords() {
  const [mousePosition, setMousePosition] = React.useState({
    x: 0,
    y: 0,
  });

  React.useEffect(() => {
    function handleMouseMove(event) {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="wrapper">
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </div>
  );
}

export default MouseCoords;
```
