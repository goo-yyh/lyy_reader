# Cleanup

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup

Video Summary

We've been learning how to start long-running processes on mount with the `useEffect` hook, but our solutions so far have been incomplete!

To show the problem, we've updated our mouse-tracking example from the [“Running On Mount” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount) so that it's conditionally rendered:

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

When `isTrackingMouse` is a truthy value, we mount the component. As we learned in the [“Component Instances” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/09-component-instances), this creates a component instance, a place for us to store data related to the component.

When `isTrackingMouse` is *falsy*, however, we unmount the component, destroying the instance and removing all associated DOM nodes.

It's intuitive to think, therefore, that any lingering effects will also be interrupted if the component unmounts, but unfortunately, it doesn't work this way.

Our `MouseTracker` component sets up the following effect:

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

When the component unmounts, the event listener remains, tracking the cursor position and calling `setMousePosition` on a component instance that shouldn't exist anymore!

This is a problem for 2 reasons:

1. Every time the component is re-mounted, another event listener will be added, without the previous one being removed.
2. Because we're referencing a part of the component instance (by calling
  
  setMousePosition
  
  ), the JavaScript garbage collector isn't able to clean up this instance! That means that every time we mount this component, we create an instance that will never be erased.

This is known as a *memory leak.* The longer the person spends using our application, the more memory it will consume. The memory will be released if the user refreshes the page, but often people will leave the same tab running for weeks or months on end!

**Why isn't the event listener removed automatically?** Here's the thing: React actually has no idea what goes on inside our effect function:

```js
// What React sees:
React.useEffect(() => {
  ????
}, []);
```

React sees that we've given it a function, and we've specified when it should be called (with the dependency array), but React can't “see inside” this function! It has no idea that we've started an event listener, since the event-listener stuff is part of the DOM.

Similarly, the JavaScript engine that runs our event listener has no idea that it was created within a component instance, and that it should be contingent on that instance existing.

Essentially, we have two independent systems here, and it's up to us to synchronize them.

Fortunately, the `useEffect` comes with a tool to make this possible: **cleanup functions.**

Here's what it looks like:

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
  }
}, []);
```

Within our effect function, we return a function that contains the cleanup work to be done. React will hang onto this function, and invoke it at the appropriate time: right before the component unmounts.

This is typically the pattern for any subscription / long-running process. We *subscribe* in the effect function, and *unsubscribe* in the cleanup function. React will call the cleanup function right before the component unmounts, stopping the process and ensuring we don't wind up with a memory leak.

> Video skipped.

In the last module, we talked about component instances, and how conditionally rendering components will create and destroy these instances. If you're still feeling fuzzy on this concept, you can review the [“Component Instances” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/09-component-instances) from Module 2.

Here's the sandbox from the video, with the cleanup function added:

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

Video Summary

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

If we run this code, we get a *different* lint warning: we're missing a dependency! Like we saw in the [Effect Lint Rules](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.03-effect-lint-rules) lesson, we need to add all state variables to the dependency array.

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

(This part is hard to summarize, I suggest watching / re-watching the video!)

- When the component mounts, we run the effect, registering the event listener, and handing React the cleanup function, like a gift waiting to be opened
- As the user moves the mouse around, the
  
  mousePosition
  
  state will be updated rapid-fire, but the effect doesn't re-run, since
  
  mousePosition
  
  isn't a dependency.
- If the user clicks the button,
  
  isEnabled
  
  flips to false. Since
  
  isEnabled
  
  is a dependency, it means the effect will re-run.
- First, though, React invokes the cleanup function!
- The event listener is removed, and because
  
  isEnabled
  
  is
  
  false
  
  , the effect is a no-op.
- This process repeats every time the user clicks the button.

The key trick here is that effects aren't meant to "stack". Before React can re-run the effect, it'll invoke the cached cleanup function, to make sure we're starting from a "clean slate".

The video ends with several diagrams illustrating this concept. They can be viewed below:

> Video skipped.

Here are the diagrams from the video:

**The order of operations:**

![A diagram showing 3 rows. Row 1, initial render: Render, then Effect. Row 2, subsequent renders: Render, then Cleanup, then Effect. Row 3, unmount: Render, then Cleanup.](../../images/04_hooks_14_01_a_diagram_showing_3_rows_row_1_initial_render_render_then_effect_row_2_subsequen.svg)

**A view of snapshots and cleanup:**

![A diagram showing how cleanup functions affect the effect from the previous render.](../../images/04_hooks_14_02_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

**Cleanup functions aren't always provided:**

![A diagram showing how cleanup functions affect the effect from the previous render.](../../images/04_hooks_14_03_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

Finally, here's the sandbox from the video. I tweaked the button's text to make it a bit clearer:

```html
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

> Refs and cleanup functions in React 19
>
> Starting in React 19, the `ref` attribute we saw earlier can *also* be given a cleanup function:
>
> ```jsx
> <input
>   ref={(element) => {
>     // This callback will be called on every render
>
>     return () => {
>       // This cleanup function will be called right before
>       // every re-render, and when the element is destroyed.
>     }
>   }}
> />
> ```
>
> **Personally, I haven’t really found a use for this yet.** Unlike `useEffect`, ref callbacks can’t be given a dependency array, which means the ref callback + cleanup fires every single time.
>
> That said, this is a very new change, and maybe I just haven’t found the right use case yet. Feel free to experiment with this!
>
> You can learn a bit more in the [React 19 patch notes](https://react.dev/blog/2024/12/05/react-19#cleanup-functions-for-refs).
