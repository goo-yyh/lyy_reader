# Stale Values

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08-stale-values

When I first started using computers in the late 90s, I used two different media players.

For livestreaming, I had RealPlayer:

![Screenshot of RealPlayer, a Windows 95 themed media player](../../images/04_hooks_16_01_screenshot_of_realplayer_a_windows_95_themed_media_player.png)

RealPlayer was OK, but it didn't really have any personality. To my teenage self, there was a *much* cooler option available: *Winamp*.

![Screenshot of Winamp, a cool retro-looking media player](../../images/04_hooks_16_02_screenshot_of_winamp_a_cool_retro_looking_media_player.png)

Between those early days and now, there have been *countless* media players, but there's something they've all had in common. Every media player I've ever used has implemented *the exact same keyboard shortcut:*

**The spacebar key will play (or pause) the currently-selected song.**

[Earlier in this module](https://courses.joshwcomeau.com/joy-of-react/03-hooks/04.01-ref-exercises#media-player), we built a simple media player, and I think we should update it to include the spacebar shortcut!

If you'd like, I'd encourage you to spend a couple minutes attempting this problem, **but I'll warn you now:** It's surprisingly tricky.

> Focus and iframes
>
> The playgrounds in this course platform use iframes for the "Result" pane. This presents a bit of a challenge for things like event listeners!
>
> To test your solution, you'll need to click within the iframe so that the spacebar event triggers within the right context. You can click anywhere within the iframe.

> Hint
>
> You'll want to register a `keydown` event listener. If they've pressed the spacebar, `event.code` will be equal to the string "Space".

```html
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef();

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

Let's talk about it.

Video Summary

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

- The React state, under the
  
  isPlaying
  
  variable.
- The internal DOM audio state, which controls whether or not the song is actually playing.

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

- We'd have to add this
  
  togglePlaying
  
  function to our effect's dependency array, which can introduce performance problems. We'll talk more about this when we cover
  
  useMemo
  
  and
  
  useCallback
  
  .
- It's too easy to forget to use this function!

To expand on that second point, I can easily imagine another developer or myself not realizing that there are actually *two* relevant pieces of state.

If we're not *super* careful, we can wind up in scenarios where the two state variables diverge. Maybe `isPlaying` is set to true, but the audio isn't playing! These issues are very tough to debug, and I'd like to make it as unlikely as possible.

**So, here's my solution:** We're going to add a *second* `useEffect` hook. This hook has 1 job: to make sure that the audio DOM node's internal state is kept in sync with the `isPlaying` state variable:

```js
React.useEffect(() => {
  if (isPlaying) {
    audioRef.current.play();
  } else {
    audioRef.current.pause();
  }
}, [isPlaying])
```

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

(In the video, there are graphs that help illustrate this; I'll place them below this summary.)

There are two potential solutions to this problem.

1. Adding the dependency
2. Using the callback escape hatch

The first option, adding the dependency, is something we saw in the [“Effect Lint Rules” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.03-effect-lint-rules). We add the `isPlaying` state to the dependency array:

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

When React invokes this function for us, it provides the current value of the state as an argument. This is the *freshest* value, plucked straight from the component instance.

With this workaround, we're able to keep a single event handler running for the entire component lifecycle.

**Which approach is best?** They both work equally well in most situations. There's a hypothetical performance benefit to this approach, but it's negligible in most cases.

It's worth becoming comfortable with both approaches. Once you understand them both, you can pick whichever you like best.

I recommend using `currentX` as the name for the parameter in the callback function. So if the state variable is `count`, I'd make the parameter `currentCount`. I also occasionally use `currentValue`. The goal is to make clear that we're *not* referencing the potentially-stale variable from the snapshot.

> Video skipped.

Here are the graphs from the video:

**Missing dependency:**

![](../../images/04_hooks_16_03_effect_stale_bugged.svg)

**Adding `isPlaying` as a dependency:**

![](../../images/04_hooks_16_04_effect_stale_with_dependency.svg)

**Solving using a callback function:**

![](../../images/04_hooks_16_05_effect_stale_with_callback.svg)

> Solution code
>

>
> We saw two potential solutions in this video.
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
>   const audioRef = React.useRef();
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
>     if (isPlaying) {
>       audioRef.current.play();
>     } else {
>       audioRef.current.pause();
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
>   const audioRef = React.useRef();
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
>     if (isPlaying) {
>       audioRef.current.play();
>     } else {
>       audioRef.current.pause();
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

> Event bubbling
>
> In our implementation above, there is a small but pesky bug with the user experience.
>
> It's not related to `useEffect` or anything we've been talking about in this module, but I wanted to share a quick video on the subject, in case you've tripped over this issue.
>
> Video Summary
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
> When we trigger an event on a DOM node, that event "bubbles" up the tree. A keydown event is triggered on the button, but also on its parent, and its grandparent, and it's great-grandparent…
>
> This is what allows us to register global event listeners! The `window` object is the top-level element in the DOM, and so all events will eventually bubble to it.
>
> Normally, when we focus the button and press "space", that event triggers on the button, but it *also* triggers on the `window` object, and every element in-between. But we can *short-circuit* this process with `event.stopPropagation()`.
>
> This method ensures that the keydown event stops at this element, and doesn't continue on upwards. This way, the window-level `keydown` event never sees the event. It counts as a click on the button, and so everything works as if we had clicked the button.
>
> To be clear, **this has nothing to do with React.** `stopPropagation()` is part of the DOM, not React. But I wanted to share this method here in case you ran into this issue and mistakenly thought it was an issue with your code.
>
> > Video skipped.

Here's our final implementation:
