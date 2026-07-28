# The useEffect hook

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.01-use-effect-hook

Video Summary

- In the first two modules of the course, we've spoken about the "core React loop": We give React a chunk of JSX, and it produces the resulting DOM. When the JSX changes (eg. because the state or props change), React will update the DOM to match, always keeping it in sync. This is React's main job, its primary purpose.
- But what about for things that fall
  
  outside
  
  of this main job? For example, what if we want to update the document's title, to include a state variable?
- This is known as a
  
  side effect
  
  . Other examples of side effects include interacting with Local Storage, or making network requests.
- React gives us a specific tool for managing side effects: the
  
  useEffect
  
  hook. We pass some code to
  
  useEffect
  
  , via a callback function, and React calls that function for us after each render.
- Why not do the work directly in the component?
  
  Well, we
  
  can
  
  , but
  
  useEffect
  
  gives us additional tools.
- We can specify
  
  dependencies
  
  so that the effect only runs sometimes, when a particular value has changed. For example:

```js
React.useEffect(() => {
  // Effect logic
  document.title = `(${count}) — Counter 2.0`;
}, [count]);
```

- By specifying
  
  [count]
  
  , we're saying that the effect logic should
  
  only
  
  run when the
  
  count
  
  variable changes.
- Effects always run after the very first render, no matter what we specify in our dependency array.

> Video skipped.

> A clarification around speed/performance
>
> In the video above, I mention that updating the title isn't *quite* in real-time. I realized that you might think that this delay is caused by useEffect, since useEffect fires *after* the render.
>
> In truth, **useEffect fires near-instantaneously.** The delay is negligible, typically less than a millisecond.
>
> **Why is there a delay, then?** When we update `document.title`, the browser doesn't immediately propagate that change to the tab's title. I'm not sure why, but there's always a bit of a delay whenever we change the document's title.

## Playing with this example

The tricky thing about this example, and the reason I did it in my local code editor, is that the document's title isn't visible when using the interactive sandboxes in this course playground. 😅

I've included the sandbox below anyway, and added a `console.log` to show the new value. You're also welcome to [run the code locally on your machine](https://github.com/joy-of-react/counter-title-example), if you really want to dig into this example.

```html
import React from 'react';
import {
  ChevronUp,
  ChevronsUp,
  ChevronDown,
  ChevronsDown,
  RotateCcw,
  Hash,
} from 'react-feather';

function Counter({ name, initialVal = 0 }) {
  const [count, setCount] = React.useState(initialVal);
  
  React.useEffect(() => {
    document.title = `(${count}) — Counter 2.0`;
    console.log('Document title is:', document.title);
  }, [count]);
  
  return (
    <>
      <h2>Hi {name}!</h2>
      <div className="wrapper">
        <p>
          <span>Current value:</span>
          <span className="count">{count}</span>
        </p>
        <div className="button-row">
          <button onClick={() => setCount(count + 1)}>
            <ChevronUp />
            <span className="visually-hidden">
              Increase slightly
            </span>
          </button>
          <button onClick={() => setCount(count + 10)}>
            <ChevronsUp />
            <span className="visually-hidden">
              Increase a lot
            </span>
          </button>
          <button onClick={() => setCount(initialVal)}>
            <RotateCcw />
            <span className="visually-hidden">Reset</span>
          </button>
          <button
            onClick={() => {
              const nextCount = Math.ceil(
                Math.random() * 100
              );
              setCount(nextCount);
            }}
          >
            <Hash />
            <span className="visually-hidden">
              Set to random value
            </span>
          </button>
          <button onClick={() => setCount(count - 10)}>
            <ChevronsDown />
            <span className="visually-hidden">
              Decrease a lot
            </span>
          </button>
          <button onClick={() => setCount(count - 1)}>
            <ChevronDown />
            <span className="visually-hidden">
              Decrease slightly
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
```

## Strict mode gotcha

Before we get too deep into `useEffect`, I want to mention a really common stumbling block.

As you use React outside this course platform, you might notice something a bit curious: effects seem to run *twice* right when the component first mounts.

This is due to a setting known as *Strict Mode*. In Strict Mode, React will automatically re-run certain chunks of code, while we're working on our applications. This is done to highlight potential issues.

**For now, Strict Mode is disabled on this course platform.** [In a few lessons](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.10-strict-mode), we'll learn all about Strict Mode, and from that moment onwards, it'll be enabled in all sandboxes in this course.
