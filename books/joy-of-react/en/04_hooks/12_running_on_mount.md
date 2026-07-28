# Running on Mount

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount

Video Summary

In this video, we explore how we might build an “auto-focusing” text input, one that captures focus when the component mounts.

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

  const inputRef = React.useRef();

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

  const inputRef = React.useRef();
  inputRef.current.focus();

  // ✂️
}
```

Unfortunately, this leads to an error:

Cannot read properties of undefined (reading 'focus').

The trouble is that when we first create the `inputRef`, it's empty (`{ current: undefined }`). It only captures the input DOM node *after* the first render.

The solution is to use the `useEffect` hook:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef();

  React.useEffect(() => {
    inputRef.current.focus();
  }, []);

  // ✂️
}
```

Critically, we're passing an *empty dependency array*. This is how we tell React, “this effect doesn't depend on any other values”. And if it doesn't depend on any values, it'll never re-run!

Effects always run after the first render, and then again whenever the dependencies change. This structure ensures it'll only run after the first render.

> Video skipped.

Here's the sandbox from the video. Uncomment the line in the effect to pull your focus:

> The “autofocus” attribute
>
> HTML form inputs have an `autofocus` property that can be used to automatically focus the element on page load:
>
> ```html
> <input autofocus type="text" />
> ```
>
> Given that there's a built-in way to auto-focus an input, why are we going through all the trouble with `useRef` and `useEffect`??
>
> **Unfortunately, it isn't safe to use the `autofocus` attribute in React.**
>
> The `autofocus` attribute only works reliably if the element is present when the page first loads. It won't work if the element is dynamically injected into the page afterwards.
>
> And in React, **pretty much every element is dynamically injected!** The only exception is if you use server-side rendering, and even then, only for the very first page the user visits on your site.
>
> And so, the solution shown above, capturing an input with a ref and triggering `.focus()` in an effect, is the best way to solve this problem in React.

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

Spend a few moments tinkering, if you'd like, to see if you can come up with a solution. A sandbox has been provided:

> Hint
>
> In order to listen for global events, you can use `window.addEventListener`. For more information, check out the [“Global Events” Lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/14-global-events) from the JavaScript Primer.
>
> Specifically, you'll want to listen for `mousemove` events. You can get the cursor position using `event.clientX` and `event.clientY`.

```html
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

> Hot reload disabled for this playground
>
> The playground component I use on this course platform features a hot reloader. When you make changes to the code, those changes are instantly applied without the “Result” pane doing a full refresh.
>
> This works great most of the time, but in certain cases, re-running the JavaScript without doing a full refresh causes problems, since the hot reloader isn’t smart enough to clean up or cancel things like global event listeners.
>
> To prevent any potential confusion, I’ve disabled the hot reloader for this playground. As a result, the “Result” pane will completely reload on every code change.
>
> There are a few other playgrounds in this course that also have the hot reloader disabled. This is indicated with a little icon in the playground’s toolbar, .

Let's talk through it:

Video Summary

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

First, we aren't ever cleaning up our event listener. Let's put that one on the back burner for now; we'll talk about cleanup in [the next lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup).

The issue I want to talk about is that **we're adding multiple event listeners.**

Because we haven't specified a dependency array, this effect will run after every single render. That means every time the user's mouse position changes, we call `window.addEventListener` *again*. If 100 mouse-move events fire, we'll have 100 event listeners.

**`window.addEventListener` is a subscription.** We only want to subscribe once, when the component first mounts.

Here's what the proper solution looks like:

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);
}, []);
```

`window.addEventListener` is not part of React, it's part of the DOM. When we call this method, we set up a long-running process that will call our callback function whenever the `mousemove` event is detected.

It's the same story with many other situations, like:

- Running an interval
- Opening a web socket connection
- Using
  
  ResizeObserver

I have some illustrations that show visually what's going on here.

With an empty dependency array, the effect only runs once, after the first render, starting a single long-running process:

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_01_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

*Without* the empty dependency array, however, our effect runs after every render, starting multiple long-running processes:

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_02_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

> Video skipped.

Here are the diagrams from the video:

**With an empty dependency array:**

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_03_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

**With no dependency array:**

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_04_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

And here's the final solution from the video:

```html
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

> Missing cleanup!
>
> In my solution above, I'm *adding* an event listener, but I never *remove* the event listener. This is a problem — it can introduce memory leaks and other problems.
>
> [Soon](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup), we'll see how to clean up our subscriptions. Please don't start applying any of these patterns in your real-world projects until you've completed that lesson!
