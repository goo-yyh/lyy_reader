# Cleanup

Long-running processes need symmetrical setup and cleanup. An Effect should stop or undo the external work it started whenever React is about to replace that setup or remove the component.

## Unmounting does not undo browser APIs

Consider a mouse-tracking component that is rendered conditionally:

```jsx
function App() {
  const [isTrackingMouse, setIsTrackingMouse] = React.useState(true);

  function toggleMouseTracking() {
    setIsTrackingMouse(!isTrackingMouse);
  }

  return (
    <div className="wrapper">
      <button onClick={toggleMouseTracking}>
        Toggle Mouse Tracking
      </button>
      {isTrackingMouse && <MouseTracker />}
    </div>
  );
}
```

When `isTrackingMouse` becomes false, React unmounts `MouseTracker` and removes its DOM. A listener owned by the browser, however, does not disappear automatically:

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

Without cleanup:

1. Every time the component is re-mounted, another event listener will be added, without the previous one being removed.
2. The browser event system keeps the callback and its closed-over values reachable. Repeated mounts therefore leak behavior and may retain memory unnecessarily.

React cannot infer which external API an Effect used or how that API should be undone:

```js
// What React sees:
React.useEffect(() => {
  ????
}, []);
```

React sees that we've given it a function, and we've specified its dependencies, but React can't infer which browser APIs the function used or how to undo them.

The browser likewise does not know that its callback belongs to a React lifecycle. The application must synchronize these two independent systems.

## Return a cleanup function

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

Setup and cleanup use the same event name and the same function reference. React invokes cleanup before running replacement setup when dependencies change, and once more after the component is removed.

This is the standard pattern for subscriptions and long-running processes: *subscribe* in setup and *unsubscribe* in cleanup. Each setup/cleanup pair should be self-contained and safe to repeat.

## Why cleanup is returned from setup

> Functions that return functions 😬
>
> One of the most confusing things to me, earlier in my career, was when functions would return functions. Stuff like this would make my head spin:
>
> ```jsx
> function doSomething() {
>   const hi = 5;
>
>   return function() {
>     return hi * 2;
>   };
> }
> ```
>
> Something similar is happening here with the `useEffect` cleanup API. Our main effect function is returning a function:
>
> ```jsx
> React.useEffect(() => {
>   // Effect logic here
>
>   // Cleanup function:
>   return () => {
>     // Cleanup logic here
>   }
> });
> ```
>
> **Here's the good news:** This is really more of an implementation detail. We don't need to get too tripped up on this curious bit of syntax.
>
> The most important thing is that you understand the fundamental idea: **We give React two functions, an effect function and a cleanup function, and React calls these functions for us at the appropriate time.**
>
> That said, there *is* a good reason for it to be set up this way. If you're curious, you can expand this sidenote for a deep dive:
>

>
> Let's suppose we had a magic wand 🪄, and we could change the React API any way we wanted.
>
> The only hard requirement is that the developer needs to be able to supply two distinct functions:
>
> - The main effect function
> - The cleanup function
>
> There are lots of ways to meet these requirements. For example, we could structure it like this:
>
> ```jsx
> React.useEffect({
>   effect: () => {
>     // Effect logic
>   },
>
>   cleanup: () => {
>     // Cleanup logic
>   },
> }, []);
> ```
>
> In this hypothetical alternative, `useEffect` takes an *object* with two separate methods: one for the effect, and one for the cleanup.
>
> I don't know about you, but to me, this seems much easier to understand. Unfortunately, however, **it doesn't work.** 😬
>
> See if you can spot the issue, once we populate it with our mouse-tracking solution:
>
> ```jsx
> React.useEffect({
>   effect: () => {
>     function handleMouseMove(event) {
>       setMousePosition({
>         x: event.clientX,
>         y: event.clientY,
>       });
>     }
>
>     window.addEventListener('mousemove', handleMouseMove);
>   },
>
>   cleanup: () => {
>     window.removeEventListener('mousemove', handleMouseMove);
>   },
> }, []);
> ```
>
> If React was actually structured this way, and we ran this code as-is, we'd get an error:
>
> Uncaught ReferenceError: handleMouseMove is not defined.
>
> We *are* defining a `handleMouseMove` function, *but it's scoped to the effect function*. Our cleanup function doesn't have access to it!
>
> Here's a simpler example showing the same issue:
>
> ```js
> const someObject = {
>   effect: () => {
>     const hi = 5;
>   },
>   cleanup: () => {
>     console.log(hi); // Uncaught ReferenceError: hi is not defined
>   }
> }
> ```
>
> It's **super common** for our cleanup functions to need access to stuff created in the effect function.
>
> Looking once more at the official implementation, we see that it allows the cleanup function to access all of the variables/functions created in the effect:
>
> ```jsx
> React.useEffect(() => {
>   function handleMouseMove(event) {
>     setMousePosition({
>       x: event.clientX,
>       y: event.clientY,
>     });
>   }
>
>   window.addEventListener('mousemove', handleMouseMove);
>
>   return () => {
>     // We have access to `handleMouseMove` because it's
>     // defined in the parent scope!
>     window.removeEventListener('mousemove', handleMouseMove);
>   };
> }, []);
> ```
>
> This is the reason the React team went with this approach — they weren't just trying to show off their functional programming skills!
>
> As mentioned above, this is an implementation detail, not something we need to worry about too much.

## Cleanup with dependencies

In the example above, we saw how to start and stop a long-running effect, tied to the component lifecycle. But what if our effect has dependencies? How do they interact with this cleanup function?

Let's look at an updated example. Instead of having a parent component that mounts/unmounts the `MouseTracker` component, what if everything happens *within* the component?

Here's the new code:

```jsx
import React from 'react';

function MouseTracker() {
  const [mousePosition, setMousePosition] = React.useState({
    x: 0,
    y: 0,
  });
  const [isEnabled, setIsEnabled] = React.useState(true);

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

  function toggleMouseTracking() {
    setIsEnabled(!isEnabled);
  }

  return (
    <>
      <button onClick={toggleMouseTracking}>
        Toggle Mouse Tracking
      </button>
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </>
  );
}

export default MouseTracker;
```

Essentially, I want to register the event listener when `isEnabled` is `true`, and unregister it when the user clicks the button, flipping `isEnabled` to `false`.

When I was first getting started with effects, my intuition was to do something like this:

```jsx
if (isEnabled) {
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
}
```

It made so much sense to me, to conditionally call the `useEffect` hook. Unfortunately, as we've learned, this violates the “Rules of Hooks”. We're not allowed to conditionally call *any* hooks.

Well, hmm. What if we move the `if` condition within the hook, like this?

```jsx
React.useEffect(() => {
  if (isEnabled) {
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
  }
}, []);
```

If we run this code, we get a *different* lint warning: we're missing a dependency! Like we saw in the [Effect Lint Rules](../04_hooks/11_effect_lint_rules.md) lesson, we need to add all state variables to the dependency array.

When we add `isEnabled` to the dependency array, we solve all of the lint warnings... and we also solve the problem!

```jsx
// ✅ This code does exactly what we want!
React.useEffect(() => {
  if (isEnabled) {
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
  }
}, [isEnabled]);
```

How exactly does this work, though?

- When the component mounts, we run the effect, registering the event listener, and handing React the cleanup function, like a gift waiting to be opened
- As the user moves the mouse around, the `mousePosition` state will be updated rapid-fire, but the effect doesn't re-run, since `mousePosition` isn't a dependency.
- If the user clicks the button, `isEnabled` flips to false. Since `isEnabled` is a dependency, it means the effect will re-run.
- First, though, React invokes the cleanup function!
- The event listener is removed, and because `isEnabled` is `false`, the effect is a no-op.
- This process repeats every time the user clicks the button.

The key trick here is that effects aren't meant to "stack". Before React can re-run the effect, it'll invoke the cached cleanup function, to make sure we're starting from a "clean slate".

Here are the diagrams:

**The order of operations:**

![A diagram showing 3 rows. Row 1, initial render: Render, then Effect. Row 2, subsequent renders: Render, then Cleanup, then Effect. Row 3, unmount: Render, then Cleanup.](../../images/04_hooks_14_01_a_diagram_showing_3_rows_row_1_initial_render_render_then_effect_row_2_subsequen.svg)

**A view of snapshots and cleanup:**

![A diagram showing how cleanup functions affect the effect from the previous render.](../../images/04_hooks_14_02_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

**Cleanup functions aren't always provided:**

![A diagram showing how cleanup functions affect the effect from the previous render.](../../images/04_hooks_14_03_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

Here is the complete implementation:

```jsx
import React from 'react';

function MouseTracker() {
  const [mousePosition, setMousePosition] = React.useState({
    x: 0,
    y: 0,
  });
  const [isEnabled, setIsEnabled] = React.useState(true);

  React.useEffect(() => {
    if (isEnabled) {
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
    }
  }, [isEnabled]);

  function toggleMouseTracking() {
    setIsEnabled(!isEnabled);
  }

  return (
    <>
      <button onClick={toggleMouseTracking}>
        Mouse Tracking: {isEnabled ? 'On' : 'Off'}
      </button>
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </>
  );
}

export default MouseTracker;
```

## Callback ref cleanup in React 19

> Refs and cleanup functions in React 19
>
> Starting in React 19, the `ref` attribute we saw earlier can *also* be given a cleanup function:
>
> ```jsx
> <input
>   ref={(element) => {
>     // Called when this ref is attached.
>
>     return () => {
>       // Called when the ref is detached.
>     }
>   }}
> />
> ```
>
> React attaches a callback ref when the target node appears, and runs its cleanup when the node is removed or when a different callback is supplied. The inline function above has a new identity on every render, so it will detach and reattach each time. A stable callback ref avoids that churn; unlike an Effect, refs do not use dependency arrays.
>
> You can learn a bit more in the [React 19 patch notes](https://react.dev/blog/2024/12/05/react-19#cleanup-functions-for-refs).
