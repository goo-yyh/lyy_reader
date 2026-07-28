# Stale Values

Most media players use the Space key to play or pause the active track. We will add that keyboard shortcut to a React media player and use the exercise to expose a stale-closure bug.

> Hint
>
> You'll want to register a `keydown` event listener. If they've pressed the spacebar, `event.code` will be equal to the string "Space".

```jsx
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef(null);

  return (
    <div className="wrapper">
      <div className="media-player">
        <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
        <div className="summary">
          <h2>Take It Easy</h2>
          <p>Bvrnout ft. Mia Vaile</p>
        </div>
        <button
          onClick={() => {
            if (isPlaying) {
              audioRef.current.pause();
            } else {
              audioRef.current.play();
            }

            setIsPlaying(!isPlaying);
          }}
        >
          {isPlaying ? <Pause /> : <Play />}
          <VisuallyHidden>Toggle playing</VisuallyHidden>
        </button>

        <audio
          ref={audioRef}
          src={src}
          onEnded={() => {
            setIsPlaying(false);
          }}
        />
      </div>
    </div>
  );
}

export default MediaPlayer;
```

## Establishing the keyboard subscription

Let's talk about it.

To start, I've implemented the standard structure we've been seeing recently:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      // TODO: Play or pause
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, []);
```

We start our subscription, listening for `keydown` events, and checking if they've pressed the spacebar key. Our cleanup function unsubscribes from this event. Because we've specified an empty dependency array, this event listener runs for the entire component lifetime.

How do we play or pause the song? Well, we have this chunk of code from earlier:

```jsx
<button
  onClick={() => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  }}
>
```

The thing that makes this one a bit tricky is that we actually have *two* bits of state we need to manage:

- The React state, under the isPlaying variable.
- The browser-managed state of the `<audio>` element, which controls whether the song is actually playing.

One option is to create a function that manages both:

```js
function togglePlaying() {
  if (isPlaying) {
    audioRef.current.pause();
  } else {
    audioRef.current.play();
  }

  setIsPlaying(!isPlaying);
}
```

We'd then call this function both when the user clicks the button, as well as within our `handleKeydown` method.

There are two issues with this approach, however:

- If `togglePlaying` is declared during render and added to an Effect dependency list, its identity changes on every render unless the function is stabilized. That can cause unnecessary subscription churn, although adding and removing this listener is usually inexpensive.
- It's too easy to forget to use this function!

To expand on that second point, I can easily imagine another developer or myself not realizing that there are actually *two* relevant pieces of state.

If we're not *super* careful, we can wind up in scenarios where the two state variables diverge. Maybe `isPlaying` is set to true, but the audio isn't playing! These issues are very tough to debug, and I'd like to make it as unlikely as possible.

**So, here's my solution:** We're going to add a *second* `useEffect` hook. This hook has 1 job: to make sure that the audio DOM node's internal state is kept in sync with the `isPlaying` state variable:

```js
React.useEffect(() => {
  const audio = audioRef.current;
  if (!audio) return;

  if (isPlaying) {
    void audio.play().catch(() => {
      setIsPlaying(false);
    });
  } else {
    audio.pause();
  }
}, [isPlaying]);
```

`HTMLMediaElement.play()` returns a Promise and can reject, for example when playback is blocked or the media cannot load. A production player should handle that rejection and listen to media events such as `play`, `pause`, `ended`, and `error` so React state reflects the element's actual state.

We can then update our button to only toggle the state variable:

```jsx
<button
  onClick={() => {
    // This work is no longer necessary:
    //
    //   if (isPlaying) {
    //     audioRef.current.pause();
    //   } else {
    //     audioRef.current.play();
    //   }

    setIsPlaying(!isPlaying);
  }}
>
```

## Where the stale closure comes from

And we can update the `isPlaying` state within our `keydown` callback as well:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      setIsPlaying(!isPlaying);
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, []);
```

Now, when we do this, we get a lint warning:

React Hook React.useEffect has a missing dependency: 'isPlaying'.

The problem with our code is that our effect only runs after the 1st render. It means we only have access to the very first snapshot, where `isPlaying` is permanently set to `false`.

Every time the user hits the spacebar key, we call `setIsPlaying(!false)`. This means that the keyboard shortcut can *start* the song, but it can't *stop* it.

There are two potential solutions to this problem.

1. Adding the dependency
2. Using the callback escape hatch

### Option 1: add the dependency

The first option, adding the dependency, is something we saw in the [“Effect Lint Rules” lesson](../04_hooks/11_effect_lint_rules.md). We add the `isPlaying` state to the dependency array:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      setIsPlaying(!isPlaying);
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, [isPlaying]);
```

In this solution, we call our cleanup function and re-run the effect whenever `isPlaying` changes. It means that we're constantly "refreshing" our `keydown` callback, so that it always has access to the most recent snapshot.

In this particular scenario, this is no problem at all; it's very quick to add / remove event listeners.

But what if the subscription/unsubscription process was slow? Is there any way to access the freshest value of `isPlaying` *without* adding it to the dependency array?

### Option 2: use a state updater

There is: **Using the callback escape hatch**

Here's what it looks like:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      setIsPlaying(currentIsPlaying => {
        return !currentIsPlaying;
      });
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, []);
```

When we pass a function to our state-setter function, React will invoke this function for us, and whatever we return becomes the new state.

For example, these two statements have the exact same effect:

```jsx
setIsPlaying(5);
setIsPlaying(() => { return 5 });
```

When React processes this update, it passes the pending state value to the updater. React queues updater functions and applies them in order, so this form is reliable even when several updates are batched.

With this workaround, we're able to keep a single event handler running for the entire component lifecycle.

Both dependency refresh and an updater can work. When the next state is calculated from the previous state, prefer the updater because it expresses that dependency directly and composes safely with queued updates.

I recommend using `currentX` as the name for the parameter in the callback function. So if the state variable is `count`, I'd make the parameter `currentCount`. I also occasionally use `currentValue`. The goal is to make clear that we're *not* referencing the potentially-stale variable from the snapshot.

Here are the graphs:

**Missing dependency:**

![A stable listener keeps reading the value captured by the first render](../../images/04_hooks_16_03_effect_stale_bugged.svg)

**Adding `isPlaying` as a dependency:**

![Adding isPlaying as a dependency refreshes the listener with each relevant render](../../images/04_hooks_16_04_effect_stale_with_dependency.svg)

**Solving using a callback function:**

![A state updater lets one stable listener calculate from pending state](../../images/04_hooks_16_05_effect_stale_with_callback.svg)

## Two complete solutions

> Solution code
>
> We saw two potential solutions in this section.
>
> **Solution 1: Adding the dependency**
>
> ```jsx
> import React from 'react';
> import { Play, Pause } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function MediaPlayer({ src }) {
>   const [isPlaying, setIsPlaying] = React.useState(false);
>
>   const audioRef = React.useRef(null);
>
>   React.useEffect(() => {
>     function handleKeyDown(event) {
>       if (event.code === 'Space') {
>         setIsPlaying(!isPlaying);
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, [isPlaying]);
>
>   React.useEffect(() => {
>     const audio = audioRef.current;
>     if (!audio) return;
>
>     if (isPlaying) {
>       void audio.play().catch(() => {
>         setIsPlaying(false);
>       });
>     } else {
>       audio.pause();
>     }
>   }, [isPlaying]);
>
>   return (
>     <div className="wrapper">
>       <div className="media-player">
>         <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
>         <div className="summary">
>           <h2>Take It Easy</h2>
>           <p>Bvrnout ft. Mia Vaile</p>
>         </div>
>         <button
>           onClick={() => {
>             setIsPlaying(!isPlaying);
>           }}
>         >
>           {isPlaying ? <Pause /> : <Play />}
>           <VisuallyHidden>Toggle playing</VisuallyHidden>
>         </button>
>
>         <audio
>           ref={audioRef}
>           src={src}
>           onEnded={() => {
>             setIsPlaying(false);
>           }}
>         />
>       </div>
>     </div>
>   );
> }
>
> export default MediaPlayer;
> ```
>
> **Solution 2: Callback form**
>
> ```jsx
> import React from 'react';
> import { Play, Pause } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function MediaPlayer({ src }) {
>   const [isPlaying, setIsPlaying] = React.useState(false);
>
>   const audioRef = React.useRef(null);
>
>   React.useEffect(() => {
>     function handleKeyDown(event) {
>       if (event.code === 'Space') {
>         setIsPlaying((currentIsPlaying) => {
>           return !currentIsPlaying;
>         });
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, []);
>
>   React.useEffect(() => {
>     const audio = audioRef.current;
>     if (!audio) return;
>
>     if (isPlaying) {
>       void audio.play().catch(() => {
>         setIsPlaying(false);
>       });
>     } else {
>       audio.pause();
>     }
>   }, [isPlaying]);
>
>   return (
>     <div className="wrapper">
>       <div className="media-player">
>         <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
>         <div className="summary">
>           <h2>Take It Easy</h2>
>           <p>Bvrnout ft. Mia Vaile</p>
>         </div>
>         <button
>           onClick={() => {
>             setIsPlaying(!isPlaying);
>           }}
>         >
>           {isPlaying ? <Pause /> : <Play />}
>           <VisuallyHidden>Toggle playing</VisuallyHidden>
>         </button>
>
>         <audio
>           ref={audioRef}
>           src={src}
>           onEnded={() => {
>             setIsPlaying(false);
>           }}
>         />
>       </div>
>     </div>
>   );
> }
>
> export default MediaPlayer;
> ```

## Space on a button and event bubbling

> Event bubbling
>
> In our implementation above, there is a small but pesky bug with the user experience.
>
> This issue is not specific to `useEffect`, but it is a useful illustration of DOM event propagation.
>
>
> There's a UX bug with our implementation: if we focus the button and then press the spacebar key, the song starts and then immediately stops, only producing a fraction of a second of audio.
>
> This happens because of an accessibility feature built into modern browsers: focusing a button and pressing either the Space key or the Enter key will simulate a click on that button, firing any attached `onClick` handlers.
>
> This is a problem, because it means that *both* the button `onClick` and the global `keydown` callback functions are firing. We wind up flipping `isPlaying` back and forth at lightspeed.
>
> To solve this problem, we can add the following code to our button:
>
> ```jsx
> <button
>   onKeyDown={(event) => {
>     if (event.code === 'Space') {
>       event.stopPropagation();
>     }
>   }}
>   onClick={() => {
>     setIsPlaying(!isPlaying);
>   }}
> >
> ```
>
> To understand what's going on here, we need to talk about *event bubbling.*
>
> When we trigger an event on a DOM node, that event "bubbles" through its ancestors. A keydown event is triggered on the button and then propagates through its parent elements, the document, and finally the window.
>
> This is what allows a window-level listener to observe many document events. `window` is not a DOM element; it is the browser global object reached after propagation through the document.
>
> Normally, when we focus the button and press "space", that event triggers on the button, but it *also* triggers on the `window` object, and every element in-between. But we can *short-circuit* this process with `event.stopPropagation()`.
>
> This method ensures that the keydown event stops at this element, and doesn't continue on upwards. This way, the window-level `keydown` event never sees the event. It counts as a click on the button, and so everything works as if we had clicked the button.
>
> This behavior is defined by the browser event system rather than React. `stopPropagation()` prevents the event from continuing to later propagation targets.
